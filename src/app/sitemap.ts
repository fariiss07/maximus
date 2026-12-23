import type { MetadataRoute } from "next";
import { adresaStranice } from "@/lib/adresa";

// Samo javne stranice. /admin i /profil namjerno nisu ovdje.
const stranice = ["", "/o-teretani", "/tim", "/clanarine", "/proizvodi", "/kontakt", "/cesta-pitanja", "/prijava", "/privatnost"];

export default function sitemap(): MetadataRoute.Sitemap {
  return stranice.map((putanja) => ({ url: `${adresaStranice}${putanja}` }));
}
