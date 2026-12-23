import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { ikonice } from "@/data/teretana";
import { db } from "@/db";
import * as shema from "@/db/shema";

export const LOZINKA_NAJMANJE = 8;
export const LOZINKA_NAJVISE = 128;

// Better Auth hešira lozinke, čuva sesije u bazi i postavlja sigurne kolačiće.
// Tajni ključ i adresu sam čita iz BETTER_AUTH_SECRET i BETTER_AUTH_URL.
export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema: shema }),
  // Samo u razvoju: dozvoli i adrese iz kućne mreže (npr. mobitel na http://192.168.1.13:3000).
  trustedOrigins: process.env.NODE_ENV === "development" ? ["http://192.168.*.*:3000"] : [],
  emailAndPassword: {
    enabled: true,
    disableSignUp: true, // račun se pravi samo kodom, u src/lib/aktivacija.ts
    minPasswordLength: LOZINKA_NAJMANJE,
    maxPasswordLength: LOZINKA_NAJVISE,
  },
  user: {
    additionalFields: {
      ikonica: { type: [...ikonice], required: true },
      // "input: false": ulogu ne može poslati niko preko /api/auth, mijenja je samo npm run admin.
      uloga: { type: ["clan", "admin"], required: false, defaultValue: "clan", input: false },
    },
  },
  rateLimit: {
    enabled: true,
    storage: "database", // Vercel ima više servera, pa brojač mora biti na jednom mjestu
    customRules: {
      "/sign-in/email": { window: 60, max: 5 }, // 5 pokušaja, pa minuta čekanja
      "/get-session": false,
    },
  },
  plugins: [nextCookies()], // mora biti zadnji
});
