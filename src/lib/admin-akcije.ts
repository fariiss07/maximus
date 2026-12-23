"use server"; // svaku ovu funkciju može pozvati bilo ko preko mreže, zato svaka prvo provjerava admina

import { and, desc, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { kategorije, oblici } from "@/data/proizvodi";
import { paketi } from "@/data/teretana";
import { db } from "@/db";
import { aktivacijskiKod, clanarina, poruka, proizvod, user } from "@/db/shema";
import { zahtijevajAdmina } from "./admin";
import { napraviKodove, NAJVISE_KODOVA } from "./kodovi";
import type { StanjeSlanja } from "./poruke";

const uspjeh = (tekst: string): StanjeSlanja => ({ uspjeh: true, poruka: tekst });
const neuspjeh = (tekst: string): StanjeSlanja => ({ uspjeh: false, poruka: tekst });
const polje = (podaci: FormData, naziv: string) => String(podaci.get(naziv) ?? "").trim();
const ispravanId = (id: number) => Number.isInteger(id) && id > 0 && id <= 2147483647;

function greskaBaze(greska: unknown) {
  console.error("Admin izmjena nije uspjela:", greska instanceof Error ? greska.cause ?? greska.message : greska);
  return neuspjeh("Nešto nije u redu na našoj strani. Pokušaj ponovo malo kasnije.");
}

function osvjezi() {
  revalidatePath("/admin", "layout");
}

export async function napraviNoveKodove(podaci: FormData): Promise<StanjeSlanja> {
  await zahtijevajAdmina();
  const paket = paketi.find((p) => p === polje(podaci, "paket"));
  const broj = Number(polje(podaci, "kolicina"));
  if (!paket) return neuspjeh("Izaberi paket.");
  if (!Number.isInteger(broj) || broj < 1 || broj > NAJVISE_KODOVA)
    return neuspjeh(`Količina mora biti cijeli broj od 1 do ${NAJVISE_KODOVA}.`);

  try {
    await napraviKodove(broj, paket);
  } catch (greska) {
    return greskaBaze(greska);
  }
  osvjezi();
  return uspjeh(`Napravljeno kodova: ${broj}. Nalaze se na vrhu tabele.`);
}

export async function ponistiKod(id: number): Promise<StanjeSlanja> {
  await zahtijevajAdmina();
  if (!ispravanId(id)) return neuspjeh("Kod nije pronađen.");
  try {
    // Uslov "slobodan": iskorišten kod se ne može poništiti, ni ako ga neko upravo aktivira.
    const redovi = await db
      .update(aktivacijskiKod)
      .set({ status: "ponisten" })
      .where(and(eq(aktivacijskiKod.id, id), eq(aktivacijskiKod.status, "slobodan")))
      .returning({ id: aktivacijskiKod.id });
    osvjezi();
    if (redovi.length === 0) return neuspjeh("Kod je u međuvremenu iskorišten ili već poništen.");
  } catch (greska) {
    return greskaBaze(greska);
  }
  return uspjeh("Kod je poništen.");
}

// "clanarinaId" je članarina koju admin vidi. Ako više nije zadnja, neko je već produžio (npr. dvostruki klik).
export async function produziClanarinu(korisnikId: string, clanarinaId: number): Promise<StanjeSlanja> {
  await zahtijevajAdmina();
  if (typeof korisnikId !== "string" || !ispravanId(clanarinaId)) return neuspjeh("Član nije pronađen.");
  try {
    const produzeno = await db.transaction(async (tx) => {
      // Zaključa člana, pa dva istovremena produženja idu jedno po jedno.
      await tx.select({ id: user.id }).from(user).where(eq(user.id, korisnikId)).for("update");
      const [zadnja] = await tx
        .select()
        .from(clanarina)
        .where(eq(clanarina.korisnikId, korisnikId))
        .orderBy(desc(clanarina.istek), desc(clanarina.id))
        .limit(1);
      if (zadnja?.id !== clanarinaId) return false;

      // Aktivna: mjesec se dodaje na istek i početak ostaje. Istekla: novi mjesec od danas.
      const stari = sql`(select ${clanarina.istek} from ${clanarina} where ${clanarina.id} = ${zadnja.id})`;
      const pocetak = sql`(select case when ${clanarina.istek} > now() then ${clanarina.pocetak} else now() end from ${clanarina} where ${clanarina.id} = ${zadnja.id})`;
      await tx.insert(clanarina).values({
        korisnikId,
        paket: zadnja.paket,
        pocetak,
        istek: sql`greatest(${stari}, now()) + interval '1 month'`,
      });
      return true;
    });
    osvjezi();
    if (!produzeno) return neuspjeh("Članarina je u međuvremenu promijenjena. Provjeri novi datum isteka.");
  } catch (greska) {
    return greskaBaze(greska);
  }
  return uspjeh("Članarina je produžena za mjesec dana.");
}

// "12", "12,5" i "12.50" u feninge. Bez decimalnog računanja, da nema grešaka u zaokruživanju.
function uFeninge(unos: string) {
  const dijelovi = unos.match(/^(\d{1,5})(?:[.,](\d{1,2}))?$/);
  return dijelovi ? Number(dijelovi[1]) * 100 + Number((dijelovi[2] ?? "").padEnd(2, "0")) : 0;
}

export async function spremiProizvod(id: number | null, podaci: FormData): Promise<StanjeSlanja> {
  await zahtijevajAdmina();
  const naziv = polje(podaci, "naziv").replace(/\s+/g, " ");
  const kolicina = polje(podaci, "kolicina");
  const opis = polje(podaci, "opis");
  const kategorija = kategorije.find((k) => k.id === polje(podaci, "kategorija"))?.id;
  const oblik = oblici.find((o) => o === polje(podaci, "oblik"));
  const cijena = uFeninge(polje(podaci, "cijena"));

  if (id !== null && !ispravanId(id)) return neuspjeh("Proizvod nije pronađen.");
  if (!naziv || naziv.length > 60) return neuspjeh("Upiši naziv (najviše 60 znakova).");
  if (!kolicina || kolicina.length > 30) return neuspjeh("Upiši količinu, npr. 300 g (najviše 30 znakova).");
  if (!opis || opis.length > 300) return neuspjeh("Upiši opis (najviše 300 znakova).");
  if (!kategorija) return neuspjeh("Izaberi kategoriju.");
  if (!oblik) return neuspjeh("Izaberi izgled slike.");
  if (cijena <= 0) return neuspjeh("Upiši cijenu u KM veću od nule, npr. 12,50.");

  const vrijednosti = { naziv, kolicina, opis, kategorija, oblik, cijena };
  try {
    const redovi =
      id === null
        ? await db
            .insert(proizvod)
            .values({ ...vrijednosti, ocjena: 0, brojOcjena: 0 })
            .returning({ id: proizvod.id })
        : await db.update(proizvod).set(vrijednosti).where(eq(proizvod.id, id)).returning({ id: proizvod.id });
    if (redovi.length === 0) return neuspjeh("Proizvod nije pronađen.");
  } catch (greska) {
    const uzrok = (greska as { cause?: { code?: string } }).cause;
    if (uzrok?.code === "23505") return neuspjeh("Proizvod s tim nazivom već postoji.");
    return greskaBaze(greska);
  }
  osvjezi();
  revalidatePath("/proizvodi");
  return uspjeh(id === null ? "Proizvod je dodan u katalog." : "Izmjene su spremljene.");
}

export async function sakrijProizvod(id: number, sakriven: boolean): Promise<StanjeSlanja> {
  await zahtijevajAdmina();
  if (!ispravanId(id) || typeof sakriven !== "boolean") return neuspjeh("Proizvod nije pronađen.");
  try {
    await db.update(proizvod).set({ sakriven }).where(eq(proizvod.id, id));
  } catch (greska) {
    return greskaBaze(greska);
  }
  osvjezi();
  revalidatePath("/proizvodi");
  return uspjeh(sakriven ? "Proizvod je sakriven." : "Proizvod je vraćen u katalog.");
}

export async function oznaciProcitano(id: number): Promise<StanjeSlanja> {
  await zahtijevajAdmina();
  if (!ispravanId(id)) return neuspjeh("Poruka nije pronađena.");
  try {
    await db.update(poruka).set({ procitana: true }).where(eq(poruka.id, id));
  } catch (greska) {
    return greskaBaze(greska);
  }
  osvjezi();
  return uspjeh("Poruka je označena kao pročitana.");
}
