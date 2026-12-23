import "server-only"; // ovaj fajl nikad ne smije u preglednik

import { and, desc, eq, gt, sql } from "drizzle-orm";
import { io } from "next/cache";
import { headers } from "next/headers";
import { cache } from "react";
import { db } from "@/db";
import { clanarina } from "@/db/shema";
import { auth } from "./auth";

// Prijavljeni korisnik ili null. "cache" pazi da se baza pita samo jednom po učitavanju stranice.
export const dajKorisnika = cache(async () => {
  const zaglavlja = await headers();
  await io(); // sesija zavisi od trenutnog vremena, pa se ne smije unaprijed pripremiti
  const sesija = await auth.api.getSession({ headers: zaglavlja });
  return sesija?.user ?? null;
});

// Ima li član Premium članarinu koja još važi.
export async function imaPremium(korisnikId: string) {
  const redovi = await db
    .select({ id: clanarina.id })
    .from(clanarina)
    .where(and(eq(clanarina.korisnikId, korisnikId), eq(clanarina.paket, "premium"), gt(clanarina.istek, sql`now()`)))
    .limit(1);
  return redovi.length > 0;
}

// Članarina s najkasnijim istekom.
export async function dajClanarinu(korisnikId: string) {
  const [zadnja] = await db
    .select({
      paket: clanarina.paket,
      pocetak: clanarina.pocetak,
      istek: clanarina.istek,
      vazi: sql<boolean>`${clanarina.istek} > now()`,
    })
    .from(clanarina)
    .where(eq(clanarina.korisnikId, korisnikId))
    .orderBy(desc(clanarina.istek))
    .limit(1);
  return zadnja;
}
