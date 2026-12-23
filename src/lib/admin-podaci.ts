import "server-only";

import { and, asc, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { aktivacijskiKod, clanarina, poruka, proizvod, user } from "@/db/shema";
import { zahtijevajAdmina } from "./admin";

export const PO_STRANICI = 50;
export type StatusClanarine = "aktivna" | "istekla";
export type StatusKoda = "slobodan" | "iskoristen" | "ponisten";

// Privatni email vlasnika (CONTACT_EMAIL) ne ispisuje se ni u panelu.
const zaPrikaz = (email: string) =>
  email.toLowerCase() === process.env.CONTACT_EMAIL?.trim().toLowerCase() ? "(privatni email)" : email;

// Uzme jedan red više od stranice, da znamo ima li sljedeća.
const stranica = <T>(redovi: T[]) => ({ redovi: redovi.slice(0, PO_STRANICI), imaJos: redovi.length > PO_STRANICI });
const preskoci = (broj: number) => (broj - 1) * PO_STRANICI;

// Za svakog člana članarina s najkasnijim istekom.
const zadnja = () =>
  db
    .selectDistinctOn([clanarina.korisnikId])
    .from(clanarina)
    .orderBy(clanarina.korisnikId, desc(clanarina.istek), desc(clanarina.id))
    .as("zadnja");

export async function dajPregled() {
  await zahtijevajAdmina();
  const z = zadnja();
  const [[clanovi], kodovi, poruke] = await Promise.all([
    db
      .select({
        aktivni: sql<number>`count(*) filter (where ${z.istek} > now())`.mapWith(Number),
        isticu: sql<number>`count(*) filter (where ${z.istek} > now() and ${z.istek} <= now() + interval '7 days')`.mapWith(Number),
      })
      .from(z),
    db.$count(aktivacijskiKod, eq(aktivacijskiKod.status, "slobodan")),
    db.$count(poruka, eq(poruka.procitana, false)),
  ]);
  return { ...clanovi, kodovi, poruke };
}

export async function dajClanove(pretraga: string, status: StatusClanarine | undefined, broj: number) {
  await zahtijevajAdmina();
  const z = zadnja();
  const uslovi: (SQL | undefined)[] = [];
  if (pretraga) {
    const uzorak = `%${pretraga.replace(/[\\%_]/g, "\\$&")}%`; // % i _ se traže doslovno
    uslovi.push(or(ilike(user.name, uzorak), ilike(user.email, uzorak)));
  }
  if (status) uslovi.push(status === "aktivna" ? sql`${z.istek} > now()` : sql`${z.istek} <= now()`);

  const redovi = await db
    .select({
      id: user.id,
      ime: user.name,
      email: user.email,
      clanarinaId: z.id,
      paket: z.paket,
      pocetak: z.pocetak,
      istek: z.istek,
      vazi: sql<boolean>`${z.istek} > now()`,
      dana: sql<number>`greatest(ceil(extract(epoch from ${z.istek} - now()) / 86400), 0)`.mapWith(Number),
    })
    .from(user)
    .innerJoin(z, eq(z.korisnikId, user.id))
    .where(and(...uslovi))
    .orderBy(asc(user.name), asc(user.id))
    .limit(PO_STRANICI + 1)
    .offset(preskoci(broj));
  return stranica(redovi.map((red) => ({ ...red, email: zaPrikaz(red.email) })));
}

export async function dajKodove(status: StatusKoda | undefined, broj: number) {
  await zahtijevajAdmina();
  const redovi = await db
    .select({
      id: aktivacijskiKod.id,
      kod: aktivacijskiKod.kod,
      paket: aktivacijskiKod.paket,
      status: aktivacijskiKod.status,
      kreiran: aktivacijskiKod.kreiran,
      iskoristio: user.name,
      iskoristenKada: aktivacijskiKod.iskoristenKada,
    })
    .from(aktivacijskiKod)
    .leftJoin(user, eq(user.id, aktivacijskiKod.iskoristio))
    .where(status && eq(aktivacijskiKod.status, status))
    .orderBy(desc(aktivacijskiKod.id))
    .limit(PO_STRANICI + 1)
    .offset(preskoci(broj));
  return stranica(redovi);
}

export async function dajProizvode() {
  await zahtijevajAdmina();
  return db.select().from(proizvod).orderBy(asc(proizvod.kategorija), asc(proizvod.id));
}

export async function dajPoruke(broj: number) {
  await zahtijevajAdmina();
  const redovi = await db
    .select()
    .from(poruka)
    .orderBy(asc(poruka.procitana), desc(poruka.id))
    .limit(PO_STRANICI + 1)
    .offset(preskoci(broj));
  return stranica(redovi.map((red) => ({ ...red, email: zaPrikaz(red.email) })));
}
