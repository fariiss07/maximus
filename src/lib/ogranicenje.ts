import "server-only";

import { eq, lt, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "@/db";
import { pokusajAktivacije } from "@/db/shema";

// Brojač pokušaja po ključu (npr. IP adresi). Red se briše nakon 15 minuta.
export async function smijePokusati(kljuc: string, najvise: number) {
  await db.delete(pokusajAktivacije).where(lt(pokusajAktivacije.prvi, sql`now() - interval '15 minutes'`));
  const [{ broj }] = await db
    .insert(pokusajAktivacije)
    .values({ ip: kljuc, broj: 1 })
    .onConflictDoUpdate({ target: pokusajAktivacije.ip, set: { broj: sql`${pokusajAktivacije.broj} + 1` } })
    .returning({ broj: pokusajAktivacije.broj });
  return broj <= najvise;
}

export async function ponistiPokusaje(kljuc: string) {
  await db.delete(pokusajAktivacije).where(eq(pokusajAktivacije.ip, kljuc));
}

export async function ipAdresa() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "nepoznata";
}
