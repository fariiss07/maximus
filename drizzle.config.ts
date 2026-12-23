import { existsSync } from "node:fs";
import { defineConfig } from "drizzle-kit";

// Drizzle Kit ne čita .env.local sam, pa ga ovdje učitavamo.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/shema.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
