# Maximus

Web stranica izmišljene teretane "Maximus" u Sarajevu. Portfolio projekat za prijavu na posao.
Radi se u fazama, jedna po jedna. Nakon svake faze čeka se potvrda korisnika.

## Tehnologije
Next.js (App Router), TypeScript, Tailwind CSS 4. PostgreSQL (Neon) uz Drizzle, prijava uz Better Auth. Objava na Vercelu.

## Komande
- `npm run dev`: razvoj, http://localhost:3000
- `npm run lint` i `npm run build`: provjera prije kraja svake faze
- Baza i aktivacijski kodovi: komande su u `docs/baza.md`

## Pravila
- Sav tekst na stranici je na bosanskom (č, ć, š, ž, đ). S korisnikom pričaj na bosanskom i jednostavno objašnjavaj.
- Email za kontakt je privatan: samo u `.env.local` kao `CONTACT_EMAIL`. Nikad u kod, docs, stranicu ili git.
- Git autor u ovom repozitoriju ima svoj lokalni email. Ne vraćaj ga na globalni.
- Lozinke, ključevi i aktivacijski kodovi nikad u kod ni u git.
- Cijene članarina i treninga, radno vrijeme, kontakt i meni su samo u `src/data/teretana.ts`. Ne prepisuj ih drugdje.
- Proizvodi i njihove cijene su u bazi (upisuje ih `scripts/proizvodi.ts`). Samo katalog: bez korpe, narudžbi i plaćanja.
- Ne izmišljaj recenzije, brojeve članova ni nagrade (izuzetak: demo ocjene proizvoda, označene na stranici). Privremeni sadržaj jasno prijavi korisniku.
- Slike i video samo s besplatnom licencom, izvor upiši u `docs/izvori.md`.
- Redovni commitovi s jasnim porukama.

## Štednja tokena
- Čitaj samo fajlove potrebne za zadatak i mijenjaj samo potrebne dijelove.
- Ne ispisuj cijeli kod u chatu. Odgovaraj kratko: šta je urađeno, koji fajlovi, šta slijedi.
- Ne pokreći podagente ako korisnik to ne traži.
- Na kraju faze ažuriraj `docs/faze.md`.

## Dokumentacija (čitaj samo kad treba)
- `docs/faze.md`: šta je završeno i šta slijedi. Pročitaj na početku novog chata.
- `docs/dizajn.md`: boje, fontovi, logo, stil. Prije rada na izgledu.
- `docs/sadrzaj.md`: sekcije, tekstovi i ponašanje menija. Prije rada na sadržaju.
- `docs/baza.md`: tabele, kodovi, aktivacija i prijava. Prije rada na bazi ili računima.
- `docs/izvori.md`: izvori slika i videa. Kad dodaješ medije.
