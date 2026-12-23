"use server"; // funkcije iz ovog fajla se izvršavaju samo na serveru

import { hashPassword } from "better-auth/crypto";
import { and, eq, lt, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ikonice } from "@/data/teretana";
import { db } from "@/db";
import { account, aktivacijskiKod, clanarina, pokusajAktivacije, user } from "@/db/shema";
import { auth, LOZINKA_NAJMANJE, LOZINKA_NAJVISE } from "./auth";
import { srediKod } from "./kodovi";

const NAJVISE_POKUSAJA = 10;

type Polja = "ime" | "email" | "lozinka" | "ponovljena" | "ikonica" | "kod";
export type StanjeAktivacije = {
  greske: Partial<Record<Polja, string>>;
  poruka?: string; // greška koja nije vezana za jedno polje
  uneseno?: { ime: string; email: string; ikonica: string; kod: string }; // bez lozinke
};

// Baca se unutar transakcije: poništi sve izmjene i kaže uz koje polje ide poruka.
class GreskaPolja extends Error {
  polje: Polja;
  constructor(polje: Polja, poruka: string) {
    super(poruka);
    this.polje = polje;
  }
}

export async function aktivirajRacun(_: StanjeAktivacije, podaci: FormData): Promise<StanjeAktivacije> {
  const tekst = (naziv: Polja) => String(podaci.get(naziv) ?? "");
  const uneseno = {
    ime: tekst("ime").trim().replace(/\s+/g, " "),
    email: tekst("email").trim().toLowerCase(),
    ikonica: tekst("ikonica"),
    kod: tekst("kod").trim(),
  };
  const lozinka = tekst("lozinka");
  const ikonica = ikonice.find((i) => i === uneseno.ikonica);
  const kod = srediKod(uneseno.kod);

  // 1. Provjera polja
  const greske: StanjeAktivacije["greske"] = {};
  if (!uneseno.ime.includes(" ") || uneseno.ime.length > 80) greske.ime = "Upiši ime i prezime.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(uneseno.email) || uneseno.email.length > 254)
    greske.email = "Upiši ispravan email, npr. ime@example.com.";
  if (lozinka.length < LOZINKA_NAJMANJE) greske.lozinka = `Lozinka mora imati najmanje ${LOZINKA_NAJMANJE} znakova.`;
  else if (lozinka.length > LOZINKA_NAJVISE) greske.lozinka = `Lozinka može imati najviše ${LOZINKA_NAJVISE} znakova.`;
  else if (lozinka !== tekst("ponovljena")) greske.ponovljena = "Lozinke se ne podudaraju.";
  if (!ikonica) greske.ikonica = "Izaberi ikonicu.";
  if (!kod) greske.kod = "Upiši kod u obliku MAX-XXXX-XXXX.";
  if (!ikonica || !kod || Object.keys(greske).length > 0) return { greske, uneseno };

  try {
    // 2. Ograničenje pokušaja. Izvan je transakcije, pa se i neuspješan pokušaj broji.
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "nepoznata";
    if (!(await smijePokusati(ip)))
      return { greske, uneseno, poruka: "Previše pokušaja. Sačekaj 15 minuta pa pokušaj ponovo." };

    // 3. Kod, korisnik, lozinka i članarina: upiše se sve ili ništa.
    const hes = await hashPassword(lozinka);
    await db.transaction(async (tx) => {
      const id = crypto.randomUUID();
      const [novi] = await tx
        .insert(user)
        .values({ id, name: uneseno.ime, email: uneseno.email, ikonica })
        .onConflictDoNothing({ target: user.email })
        .returning({ id: user.id });

      // Red se mijenja samo ako je kod još slobodan. Ako dvoje pokuša istovremeno,
      // baza drugog pusti da čeka, a zatim mu javi da slobodnog koda više nema.
      const [iskoristen] = await tx
        .update(aktivacijskiKod)
        .set({ status: "iskoristen", iskoristio: novi?.id, iskoristenKada: sql`now()` })
        .where(and(eq(aktivacijskiKod.kod, kod), eq(aktivacijskiKod.status, "slobodan")))
        .returning({ id: aktivacijskiKod.id, paket: aktivacijskiKod.paket });

      // Prvo kod, pa email: ko nema ispravan kod, ne može saznati čiji email postoji.
      if (!iskoristen)
        throw new GreskaPolja("kod", "Kod nije ispravan ili je već iskorišten. Provjeri ga ili pitaj na recepciji.");
      if (!novi) throw new GreskaPolja("email", "Račun s ovim emailom već postoji. Prijavi se ili upiši drugi email.");

      await tx
        .insert(account)
        .values({ id: crypto.randomUUID(), accountId: id, providerId: "credential", userId: id, password: hes });
      await tx.insert(clanarina).values({
        korisnikId: id,
        paket: iskoristen.paket,
        pocetak: sql`now()`,
        istek: sql`now() + interval '1 month'`,
        kodId: iskoristen.id,
      });
    });
    await db.delete(pokusajAktivacije).where(eq(pokusajAktivacije.ip, ip));
  } catch (greska) {
    if (greska instanceof GreskaPolja) return { greske: { [greska.polje]: greska.message }, uneseno };
    console.error("Aktivacija nije uspjela:", greska instanceof Error ? greska.cause ?? greska.message : greska);
    return { greske, uneseno, poruka: "Nešto nije u redu na našoj strani. Pokušaj ponovo malo kasnije." };
  }

  // 4. Račun postoji. Prijavi korisnika, a ako to ne uspije, neka se prijavi sam.
  let cilj = "/profil";
  try {
    await auth.api.signInEmail({ body: { email: uneseno.email, password: lozinka }, headers: await headers() });
  } catch {
    cilj = "/prijava";
  }
  redirect(cilj);
}

async function smijePokusati(ip: string) {
  await db.delete(pokusajAktivacije).where(lt(pokusajAktivacije.prvi, sql`now() - interval '15 minutes'`));
  const [{ broj }] = await db
    .insert(pokusajAktivacije)
    .values({ ip, broj: 1 })
    .onConflictDoUpdate({ target: pokusajAktivacije.ip, set: { broj: sql`${pokusajAktivacije.broj} + 1` } })
    .returning({ broj: pokusajAktivacije.broj });
  return broj <= NAJVISE_POKUSAJA;
}
