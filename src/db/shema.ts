// Opis svih tabela u bazi. Nakon izmjene: npm run baza:nova, pa npm run baza:migracija.
// Uvozi su s ".ts" jer ovaj fajl čitaju i skripte koje se pokreću bez Next.js-a.
import { bigint, boolean, index, integer, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { kategorije, oblici, type Kategorija } from "../data/proizvodi.ts";
import { ikonice, paketi } from "../data/teretana.ts";

export const paketEnum = pgEnum("paket", paketi);
export const ikonicaEnum = pgEnum("ikonica", ikonice);
export const statusKodaEnum = pgEnum("status_koda", ["slobodan", "iskoristen", "ponisten"]);
export const ulogaEnum = pgEnum("uloga", ["clan", "admin"]);

const vrijeme = (naziv: string) => timestamp(naziv, { withTimezone: true });

// --- Tabele biblioteke Better Auth. Imena polja određuje ona, zato su na engleskom. ---

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: vrijeme("created_at").notNull().defaultNow(),
  updatedAt: vrijeme("updated_at").notNull().defaultNow(),
  ikonica: ikonicaEnum("ikonica").notNull(), // naše dodatno polje
  uloga: ulogaEnum("uloga").notNull().default("clan"), // naše polje, mijenja ga samo npm run admin
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: vrijeme("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: vrijeme("created_at").notNull().defaultNow(),
    updatedAt: vrijeme("updated_at").notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

// Ovdje je heširana lozinka, odvojena od podataka o korisniku.
export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: vrijeme("access_token_expires_at"),
    refreshTokenExpiresAt: vrijeme("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: vrijeme("created_at").notNull().defaultNow(),
    updatedAt: vrijeme("updated_at").notNull().defaultNow(),
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: vrijeme("expires_at").notNull(),
    createdAt: vrijeme("created_at").notNull().defaultNow(),
    updatedAt: vrijeme("updated_at").notNull().defaultNow(),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)],
);

// Broji pokušaje prijave.
export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

// --- Naše tabele ---

export const aktivacijskiKod = pgTable("aktivacijski_kod", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  kod: text("kod").notNull().unique(),
  paket: paketEnum("paket").notNull(),
  status: statusKodaEnum("status").notNull().default("slobodan"),
  kreiran: vrijeme("kreiran").notNull().defaultNow(),
  iskoristio: text("iskoristio").references(() => user.id, { onDelete: "set null" }),
  iskoristenKada: vrijeme("iskoristen_kada"),
});

// Jedan član može imati više članarina (npr. produženje). Važeća je ona kojoj istek nije prošao.
export const clanarina = pgTable(
  "clanarina",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    korisnikId: text("korisnik_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    paket: paketEnum("paket").notNull(),
    pocetak: vrijeme("pocetak").notNull(),
    istek: vrijeme("istek").notNull(),
    kodId: integer("kod_id") // prazno kad članarinu produži admin
      .unique() // jedan kod daje najviše jednu članarinu
      .references(() => aktivacijskiKod.id),
  },
  (t) => [index("clanarina_korisnik_istek_idx").on(t.korisnikId, t.istek)],
);

export const kategorijaEnum = pgEnum(
  "kategorija",
  kategorije.map((k) => k.id) as [Kategorija, ...Kategorija[]],
);
export const oblikEnum = pgEnum("oblik", oblici);

// Katalog proizvoda koji se kupuju u teretani. Uređuju se u admin panelu.
export const proizvod = pgTable("proizvod", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  naziv: text("naziv").notNull().unique(),
  kategorija: kategorijaEnum("kategorija").notNull(),
  kolicina: text("kolicina").notNull(),
  opis: text("opis").notNull(),
  cijena: integer("cijena").notNull(), // u feninzima
  ocjena: integer("ocjena").notNull(), // u desetinama: 47 = 4,7
  brojOcjena: integer("broj_ocjena").notNull(),
  oblik: oblikEnum("oblik").notNull(), // oblik nacrtane slike
  slika: text("slika"), // putanja prave fotografije u public/, npr. /proizvodi/whey.jpg
  sakriven: boolean("sakriven").notNull().default(false), // sakriven se ne vidi u katalogu
});

export const pokusajAktivacije = pgTable("pokusaj_aktivacije", {
  ip: text("ip").primaryKey(),
  broj: integer("broj").notNull(),
  prvi: vrijeme("prvi").notNull().defaultNow(),
});

// Prijave na novosti. "unique": isti email se upiše samo jednom.
export const novosti = pgTable("novosti", {
  email: text("email").primaryKey(),
  prijavljen: vrijeme("prijavljen").notNull().defaultNow(),
});

// Poruke iz kontakt forme.
export const poruka = pgTable("poruka", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  ime: text("ime").notNull(),
  email: text("email").notNull(),
  telefon: text("telefon"),
  tekst: text("tekst").notNull(),
  kreirana: vrijeme("kreirana").notNull().defaultNow(),
  procitana: boolean("procitana").notNull().default(false),
});
