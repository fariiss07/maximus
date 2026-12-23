// Koriste ga aktivacija, admin panel i skripta, zato su uvozi s ".ts".
import { randomInt } from "node:crypto";
import type { Paket } from "../data/teretana.ts";
import { db } from "../db/index.ts";
import { aktivacijskiKod } from "../db/shema.ts";

export const NAJVISE_KODOVA = 500;

// Bez 0/O i 1/I/L, jer se lako zamijene pri prepisivanju.
const ZNAKOVI = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const ISPRAVAN = new RegExp(`^MAX([${ZNAKOVI}]{4})([${ZNAKOVI}]{4})$`);

// randomInt je kriptografski siguran, za razliku od Math.random.
export function generisiKod() {
  const dio = () => Array.from({ length: 4 }, () => ZNAKOVI[randomInt(ZNAKOVI.length)]).join("");
  return `MAX-${dio()}-${dio()}`;
}

// "max abcd 2345" i "MAXABCD2345" postaju "MAX-ABCD-2345". Vraća null ako oblik nije ispravan.
export function srediKod(unos: string) {
  const dijelovi = unos.toUpperCase().replace(/[\s-]/g, "").match(ISPRAVAN);
  return dijelovi && `MAX-${dijelovi[1]}-${dijelovi[2]}`;
}

// Napravi i upiše nove kodove. Ako se kod slučajno ponovi, baza ga preskoči, pa petlja napravi drugi.
export async function napraviKodove(broj: number, paket: Paket) {
  const novi: string[] = [];
  while (novi.length < broj) {
    const redovi = Array.from({ length: broj - novi.length }, () => ({ kod: generisiKod(), paket }));
    const upisani = await db
      .insert(aktivacijskiKod)
      .values(redovi)
      .onConflictDoNothing()
      .returning({ kod: aktivacijskiKod.kod });
    novi.push(...upisani.map((red) => red.kod));
  }
  return novi;
}
