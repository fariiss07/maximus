// Javna adresa stranice, za sitemap, robots.txt i linkove za dijeljenje.
// Lokalno i na Vercelu dolazi iz BETTER_AUTH_URL. Ako nije postavljena, na Vercelu se uzme glavna domena projekta.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const adresaStranice = (
  process.env.BETTER_AUTH_URL || (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/+$/, "");
