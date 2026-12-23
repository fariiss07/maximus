# Maximus

Web stranica izmišljene teretane u Sarajevu. Demo projekat za portfolio: teretana, ljudi, cijene i proizvodi ne postoje.

## Funkcionalnosti
- Stranice o teretani, timu, članarinama, proizvodima, kontaktu i čestim pitanjima, prilagođene mobitelu, tabletu i računaru.
- Članski račun koji se otvara samo aktivacijskim kodom dobijenim na recepciji, prijava i odjava.
- Profil s članarinom i datumom isteka.
- Katalog proizvoda s filterom i popustom od 5% za članove (bez online kupovine).
- Kontakt forma i prijava na novosti.
- Admin panel: pregled, članovi i produženje članarine, kodovi, proizvodi i poruke.
- Ograničenje broja pokušaja prijave, aktivacije i slanja formi.

## Tehnologije
Next.js (App Router), React, TypeScript, Tailwind CSS 4, PostgreSQL (Neon), Drizzle ORM, Better Auth, Resend, Vercel.

## Pokretanje
Potreban je Node.js 22.18 ili noviji.

1. `npm install`
2. Kopiraj `.env.example` u `.env.local` i upiši svoje vrijednosti (uputa je u fajlu). Baza može biti besplatna, npr. na https://neon.com.
3. `npm run baza:migracija` pravi tabele, a `npm run proizvodi` upisuje početne proizvode.
4. `npm run dev`, zatim otvori http://localhost:3000

Aktivacijski kod se pravi komandom `npm run kodovi -- 1 premium` i upisuje na `/clanarine`. Kako rade baza, aktivacija i admin panel: [docs/baza.md](docs/baza.md).

## Izvori slika i videa
Slike i video su s [Pexelsa](https://www.pexels.com/license/) (besplatna licenca). Ikone sadržaja su iz seta [Material Design Icons](https://pictogrammers.com/library/mdi/) (Apache 2.0), fontovi Anton i Inter s Google Fontsa (SIL OFL). Logo i ostale ikone nacrtani su za ovaj projekat. Pregled po fajlovima: [docs/izvori.md](docs/izvori.md).
