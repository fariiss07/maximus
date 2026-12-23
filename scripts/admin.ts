// npm run admin -- email   postojećem računu dodijeli ulogu admina
import { eq } from "drizzle-orm";
import { bazen, db } from "../src/db/index.ts";
import { user } from "../src/db/shema.ts";

const email = process.argv[2]?.trim().toLowerCase();

try {
  if (!process.env.DATABASE_URL) throw new Error("U .env.local nedostaje DATABASE_URL.");
  if (!email) throw new Error("Primjer: npm run admin -- ime@example.com");
  const redovi = await db.update(user).set({ uloga: "admin" }).where(eq(user.email, email)).returning({ ime: user.name });
  if (redovi.length === 0) throw new Error("Račun s tim emailom ne postoji. Prvo ga napravi kodom na /clanarine.");
  console.log(`${redovi[0].ime} je sada admin.`);
} catch (greska) {
  const { message, cause } = greska as Error;
  console.error(cause instanceof Error ? cause.message : message);
  process.exitCode = 1;
} finally {
  await bazen.end();
}
