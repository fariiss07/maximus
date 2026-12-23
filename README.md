# Maximus

Web stranica izmišljene teretane u Sarajevu. Portfolio projekat (Next.js, TypeScript, Tailwind CSS, PostgreSQL).

## Pokretanje
1. `npm install`
2. Kopiraj `.env.example` u `.env.local` i upiši svoje vrijednosti (uputa je u fajlu). Baza može biti besplatna, npr. na https://neon.com.
3. `npm run baza:migracija` napravi tabele u bazi.
4. `npm run dev`, zatim otvori http://localhost:3000

## Računi članova
Račun se otvara samo aktivacijskim kodom. Napravi ga komandom `npm run kodovi -- 1 premium`, pa ga upiši na `/clanarine`.
Kako rade baza i aktivacija: `docs/baza.md`.

Izvori slika i videa: `docs/izvori.md`.
