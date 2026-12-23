# Baza

PostgreSQL na Neonu. Tabele su opisane u `src/db/shema.ts`, a veza je u `.env.local` kao `DATABASE_URL`.

## Komande
- `npm run baza:migracija`: primijeni promjene na bazu. Pokreni jednom na novoj bazi i nakon svake nove migracije.
- `npm run baza:nova`: nakon izmjene `shema.ts` napravi novu migraciju u `drizzle/`. Migracije idu u git.
- `npm run kodovi -- 10 premium`: napravi i ispiši kodove. Paketi: `obicna`, `premium`, `8treninga`.
- `npm run kodovi:slobodni`: prikaži neiskorištene kodove.
- `npm run proizvodi`: upiši početne proizvode iz `scripts/proizvodi.ts` u praznu tabelu. Ako proizvodi postoje, upiše samo fotografije, da ne pregazi izmjene iz panela.
- `npm run admin -- email`: postojećem računu dodijeli ulogu admina. Preko stranice se to ne može.

Kodovi su samo u bazi. Ne upisuj ih u git, dokumentaciju ni kod.

## Tabele
- `user`, `session`, `account`, `verification`, `rate_limit`: pripadaju biblioteci Better Auth. Heširana lozinka je u `account`. `user.ikonica` i `user.uloga` (`clan` ili `admin`) su naša dodatna polja.
- `aktivacijski_kod`: kod, paket, status (`slobodan`, `iskoristen`, `ponisten`), kada je kreiran, ko ga je iskoristio i kada.
- `clanarina`: korisnik, paket, početak, istek i kod (prazan kad je produži admin). Jedan korisnik može imati više članarina.
- `proizvod`: katalog. `cijena` je cijeli broj feninga (5500 = 55,00 KM), `ocjena` je u desetinama (47 = 4,7). Ocjene su demo podaci; proizvod iz panela nema ocjenu (0). `sakriven` ga skida iz kataloga.
- `poruka`: poruke iz kontakt forme, s oznakom je li pročitana.
- `novosti`: emailovi prijavljeni na novosti. Vide se samo u bazi.
- `pokusaj_aktivacije`: broj pokušaja po IP adresi. Red se briše nakon 15 minuta ili uspješne aktivacije.

Oznake paketa i ikonica dolaze iz `src/data/teretana.ts`.

## Aktivacija računa (`src/lib/aktivacija.ts`)
1. Provjera polja.
2. Najviše 10 pokušaja u 15 minuta po IP adresi. Brojač je izvan transakcije.
3. Jedna transakcija: korisnik, kod, lozinka i članarina na mjesec dana. Ako nešto ne uspije, poništi se sve i kod ostaje slobodan. Kod se mijenja uz uslov `status = 'slobodan'`, pa ga dvije osobe ne mogu iskoristiti istovremeno.
4. Prijava i prelazak na `/profil`.

Greška za zauzet email se prikazuje samo uz ispravan kod.

## Prijava (`src/lib/auth.ts`)
Obična registracija je isključena. Prijava: 5 pokušaja, pa minuta čekanja po IP adresi.
IP adresa se čita iz zaglavlja `x-forwarded-for`, koje na Vercelu postavlja sam Vercel. Na drugom hostingu to treba provjeriti.
Prijavljenog korisnika na serveru daje `dajKorisnika()` iz `src/lib/korisnik.ts`.

## Admin panel (`/admin`)
- Provjera je u `src/lib/admin.ts`. Zove je svaka funkcija za čitanje (`src/lib/admin-podaci.ts`) i svaka izmjena (`src/lib/admin-akcije.ts`). Nova funkcija mora početi s `zahtijevajAdmina()`.
- Gost ide na `/prijava`, član vidi "Stranica ne postoji".
- Produženje: aktivnoj članarini dodaje mjesec na istek, istekloj daje mjesec od danas. Upisuje se novi red, paket ostaje isti.
- Email jednak `CONTACT_EMAIL` u panelu se prikazuje kao "(privatni email)".
- Uloga se oduzima samo direktno u bazi.

## Brisanje podataka na zahtjev
Stranica `/privatnost` obećava brisanje. U panelu toga nema, pa se radi u Neonu (SQL Editor), nakon provjere da zahtjev stvarno dolazi od vlasnika emaila:
`delete from "user" where email = '...';` (briše i lozinku, sesije i članarine) , `delete from poruka where email = '...';` i `delete from novosti where email = '...';`

## Popust od 5%
Procenat, računanje (zaokruženo na najbliži fening) i format cijene su u `src/lib/cijene.ts`. Uslov je `dajClanarinu(korisnikId).vazi`, bilo koji paket, i provjerava se na serveru.

## Prava fotografija proizvoda
Stavi sliku u `public/proizvodi/`, u `scripts/proizvodi.ts` dodaj je proizvodu (polje `slika`) i pokreni `npm run proizvodi`. Proizvodu dodanom u panelu slika se zasad ne može dodati ovim putem.
