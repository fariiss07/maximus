import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as shema from "./shema.ts";

// U razvoju Next.js ponovo učitava fajlove pri svakoj izmjeni.
// Zato vezu čuvamo globalno, da se ne otvara nova svaki put.
const globalno = globalThis as typeof globalThis & { bazen?: Pool };

export const bazen = globalno.bazen ?? new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
if (process.env.NODE_ENV !== "production") globalno.bazen = bazen;

export const db = drizzle(bazen, { schema: shema });
