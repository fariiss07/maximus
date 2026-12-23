"use server"; // funkcije iz ovog fajla se izvršavaju samo na serveru

import { emailUkljucen, posaljiVlasniku } from "./email";
import { ipAdresa, smijePokusati } from "./ogranicenje";

export type StanjeSlanja = { uspjeh: boolean; poruka: string };

const neuspjeh = (poruka: string): StanjeSlanja => ({ uspjeh: false, poruka });
const tekst = (podaci: FormData, polje: string) => String(podaci.get(polje) ?? "").trim();
const ispravanEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;

export async function posaljiPitanje(podaci: FormData): Promise<StanjeSlanja> {
  const ime = tekst(podaci, "ime").replace(/\s+/g, " ");
  const email = tekst(podaci, "email");
  const telefon = tekst(podaci, "telefon");
  const poruka = tekst(podaci, "poruka");

  if (!ime || ime.length > 80) return neuspjeh("Upiši ime (najviše 80 znakova).");
  if (!ispravanEmail(email)) return neuspjeh("Upiši ispravan email, npr. ime@example.com.");
  if (telefon.length > 30) return neuspjeh("Broj telefona je predug.");
  if (!poruka || poruka.length > 3000) return neuspjeh("Upiši poruku (najviše 3000 znakova).");

  return posalji(
    {
      naslov: `Maximus: pitanje od ${ime}`,
      tekst: `Ime: ${ime}\nEmail: ${email}\nTelefon: ${telefon || "-"}\n\n${poruka}`,
      odgovorNa: email,
    },
    "Hvala, poruka je poslana. Javit ćemo ti se.",
  );
}

export async function prijaviNaNovosti(podaci: FormData): Promise<StanjeSlanja> {
  const email = tekst(podaci, "email");
  if (!ispravanEmail(email)) return neuspjeh("Upiši ispravan email, npr. ime@example.com.");

  return posalji(
    { naslov: "Maximus: nova prijava na novosti", tekst: `Na novosti se prijavio: ${email}`, odgovorNa: email },
    "Hvala, prijava je zaprimljena.",
  );
}

async function posalji(poruka: Parameters<typeof posaljiVlasniku>[0], hvala: string): Promise<StanjeSlanja> {
  if (!emailUkljucen()) return neuspjeh("Slanje još nije uključeno, pa podaci nisu poslani.");
  try {
    // Najviše 5 slanja u 15 minuta po IP adresi, da niko ne zatrpa sanduče.
    if (!(await smijePokusati(`poruka:${await ipAdresa()}`, 5)))
      return neuspjeh("Previše pokušaja. Sačekaj 15 minuta pa pokušaj ponovo.");
    await posaljiVlasniku(poruka);
    return { uspjeh: true, poruka: hvala };
  } catch (greska) {
    console.error("Slanje poruke nije uspjelo:", greska instanceof Error ? greska.message : greska);
    return neuspjeh("Slanje nije uspjelo. Pokušaj ponovo malo kasnije ili nas nazovi.");
  }
}
