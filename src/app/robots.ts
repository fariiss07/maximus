import type { MetadataRoute } from "next";
import { adresaStranice } from "@/lib/adresa";

// /admin i /profil ne zabranjujemo ovdje: Google mora moći doći do njih da vidi "noindex" (next.config.ts).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${adresaStranice}/sitemap.xml`,
  };
}
