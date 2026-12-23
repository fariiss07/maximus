import { randomInt } from "node:crypto";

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
