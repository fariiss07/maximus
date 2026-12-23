// npm run kodovi -- 10 premium   napravi 10 kodova za paket Premium
// npm run kodovi:slobodni        prikaži neiskorištene kodove
import { asc, eq } from "drizzle-orm";
import { paketi, type Paket } from "../src/data/teretana.ts";
import { bazen, db } from "../src/db/index.ts";
import { aktivacijskiKod } from "../src/db/shema.ts";
import { generisiKod } from "../src/lib/kodovi.ts";

const NAJVISE = 500;

async function prikaziSlobodne() {
  const kodovi = await db
    .select()
    .from(aktivacijskiKod)
    .where(eq(aktivacijskiKod.status, "slobodan"))
    .orderBy(asc(aktivacijskiKod.paket), asc(aktivacijskiKod.id));
  for (const { kod, paket, kreiran } of kodovi) {
    console.log(`${kod}  ${paket.padEnd(10)} ${kreiran.toLocaleDateString("bs-BA")}`);
  }
  console.log(`Ukupno neiskorištenih: ${kodovi.length}`);
}

async function napravi(broj: number, paket: Paket) {
  const novi: string[] = [];
  // Ako se kod slučajno ponovi, baza ga preskoči, pa petlja napravi drugi.
  while (novi.length < broj) {
    const redovi = Array.from({ length: broj - novi.length }, () => ({ kod: generisiKod(), paket }));
    const upisani = await db
      .insert(aktivacijskiKod)
      .values(redovi)
      .onConflictDoNothing()
      .returning({ kod: aktivacijskiKod.kod });
    novi.push(...upisani.map((red) => red.kod));
  }
  console.log(`Novi kodovi (${paket}):\n${novi.join("\n")}`);
}

const [prvi, drugi] = process.argv.slice(2);
const broj = Number(prvi);
const paket = paketi.find((p) => p === drugi);

try {
  if (!process.env.DATABASE_URL) throw new Error("U .env.local nedostaje DATABASE_URL.");
  if (prvi === "slobodni") await prikaziSlobodne();
  else if (Number.isInteger(broj) && broj >= 1 && broj <= NAJVISE && paket) await napravi(broj, paket);
  else throw new Error(`Primjer: npm run kodovi -- 10 premium\nBroj: 1-${NAJVISE}. Paketi: ${paketi.join(", ")}.`);
} catch (greska) {
  const { message, cause } = greska as Error;
  console.error(cause instanceof Error ? cause.message : message);
  process.exitCode = 1;
} finally {
  await bazen.end();
}
