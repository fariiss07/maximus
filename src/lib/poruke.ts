"use server"; // funkcije iz ovog fajla se izvršavaju samo na serveru

import { db } from "@/db";
import { novosti, poruka as tabelaPoruka } from "@/db/shema";
import { emailUkljucen, posaljiVlasniku } from "./email";
import { ipAdresa, smijePokusati } from "./ogranicenje";

export type StanjeSlanja = { uspjeh: boolean; poruka: string };

const neuspjeh = (poruka: string): StanjeSlanja => ({ uspjeh: false, poruka });
const tekst = (podaci: FormData, polje: string) => String(podaci.get(polje) ?? "").trim();
const ispravanEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;

// Najviše 5 slanja u 15 minuta po IP adresi, da niko ne zatrpa sanduče.
const smijeSlati = async () => smijePokusati(`poruka:${await ipAdresa()}`, 5);
const previse = neuspjeh("Previše pokušaja. Sačekaj 15 minuta pa pokušaj ponovo.");

export async function posaljiPitanje(podaci: FormData): Promise<StanjeSlanja> {
  const ime = tekst(podaci, "ime").replace(/\s+/g, " ");
  const email = tekst(podaci, "email");
  const telefon = tekst(podaci, "telefon");
  const poruka = tekst(podaci, "poruka");

  if (!ime || ime.length > 80) return neuspjeh("Upiši ime (najviše 80 znakova).");
  if (!ispravanEmail(email)) return neuspjeh("Upiši ispravan email, npr. ime@example.com.");
  if (telefon.length > 30) return neuspjeh("Broj telefona je predug.");
  if (!poruka || poruka.length > 3000) return neuspjeh("Upiši poruku (najviše 3000 znakova).");

  try {
    if (!(await smijeSlati())) return previse;
    await db.insert(tabelaPoruka).values({ ime, email, telefon: telefon || null, tekst: poruka });
  } catch (greska) {
    console.error("Spremanje poruke nije uspjelo:", greska instanceof Error ? greska.cause ?? greska.message : greska);
    return neuspjeh("Slanje nije uspjelo. Pokušaj ponovo malo kasnije ili nas nazovi.");
  }

  // Poruka je sačuvana i vidi se u admin panelu. Email je samo obavijest, pa njegova greška ne smeta.
  if (emailUkljucen()) {
    try {
      await posaljiVlasniku({
        naslov: `Maximus: pitanje od ${ime}`,
        tekst: `Ime: ${ime}\nEmail: ${email}\nTelefon: ${telefon || "-"}\n\n${poruka}`,
        odgovorNa: email,
      });
    } catch (greska) {
      console.error("Slanje obavijesti nije uspjelo:", greska instanceof Error ? greska.message : greska);
    }
  }
  return { uspjeh: true, poruka: "Hvala, poruka je zaprimljena. Javit ćemo ti se." };
}

export async function prijaviNaNovosti(podaci: FormData): Promise<StanjeSlanja> {
  const email = tekst(podaci, "email").toLowerCase();
  if (!ispravanEmail(email)) return neuspjeh("Upiši ispravan email, npr. ime@example.com.");

  try {
    if (!(await smijeSlati())) return previse;
    // Već prijavljen email se preskače, a odgovor je isti, da niko ne može provjeriti tuđu prijavu.
    await db.insert(novosti).values({ email }).onConflictDoNothing();
  } catch (greska) {
    console.error("Prijava na novosti nije uspjela:", greska instanceof Error ? greska.cause ?? greska.message : greska);
    return neuspjeh("Prijava nije uspjela. Pokušaj ponovo malo kasnije.");
  }
  return { uspjeh: true, poruka: "Hvala na prijavi!" };
}
