import "server-only";

import { notFound, redirect } from "next/navigation";
import { dajKorisnika } from "./korisnik";

// Jedina provjera admina. Zove je svaka funkcija koja čita ili mijenja podatke panela.
// Uloga se čita iz baze pri svakom zahtjevu, pa oduzimanje uloge vrijedi odmah.
export async function zahtijevajAdmina() {
  const korisnik = await dajKorisnika();
  if (!korisnik) redirect("/prijava");
  if (korisnik.uloga !== "admin") notFound();
  return korisnik;
}
