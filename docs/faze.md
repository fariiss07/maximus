# Faze

- [x] **1. Početna stranica i hamburger meni.** Forme su samo izgled.
- [x] **2. Članarine i računi.** `/clanarine`, `/prijava`, `/profil`, baza, aktivacijski kodovi. Vidi `docs/baza.md`. Čeka potvrdu korisnika.
  - Član plati na recepciji, dobije kod i njime sam otvori račun. Obične registracije nema.
- [ ] **3.** Slanje poruka na email, prijava na novosti, zaboravljena lozinka i potvrda emaila.
  - Urađeno: pitanja i prijave na novosti šalju se vlasniku preko Resenda (`src/lib/poruke.ts`). Treba `RESEND_API_KEY`.
  - Prijave na novosti se ne spremaju u bazu, stižu samo na email.
- [x] **4.** Katalog proizvoda na `/proizvodi`, s popustom od 5% za članove s važećom članarinom. Kupuje se samo lično u teretani. Čeka potvrdu korisnika.
- [ ] **5.** Admin panel: članovi, generisanje kodova, poruke, uređivanje proizvoda.
- [ ] **6.** Stranice ~~O teretani~~ (urađeno prije reda, čeka potvrdu), ~~Upoznaj tim~~ (urađeno prije reda, čeka potvrdu), ~~Kontakt, Česta pitanja~~ (urađeno prije reda, čeka potvrdu). Testiranje, README, objava.

## Otvoreno
- Produženje članarine novim kodom na postojećem računu. Baza je spremna, forma ne postoji. Prijedlog: uz proširenje profila.
- Za paket "8 treninga" prati se samo datum isteka, ne i broj iskorištenih treninga.

## Privremeno, treba zamijeniti
- Bez `RESEND_API_KEY` forme ne šalju ništa i to jasno kažu. Pošiljalac je `onboarding@resend.dev`, što radi samo za email Resend računa. Za druge primaoce treba vlastita domena.
- Na `/tim` su osobe izmišljene, a slike privremene. Podaci su u `src/data/tim.ts`. Tekst o WhatsApp zajednici je prijedlog.
- Link WhatsApp grupe još nije postavljen (`WHATSAPP_GROUP_URL` u `.env.local`, na Vercelu u postavkama). Do tada premium član vidi "Grupa uskoro".
- Proizvodi, cijene, opisi i ocjene na `/proizvodi` su demo podaci, a slike su nacrtane (`scripts/proizvodi.ts`).
- Email `info@maximus.example` je izmišljen. Mapa i upute traže "Alipašina, Sarajevo", pa pokazuju ulicu, ne tačan ulaz.
- Na `/cesta-pitanja` odgovori o načinu plaćanja i o tome šta ponijeti su prijedlog.
- Tekstovi sekcija, video i slike su prijedlog, korisnik ih može zamijeniti.
- `/o-teretani` navodi žensku zonu, comfort zonu, piće, grupne i lične treninge. Provjeriti da to odgovara ponudi.
- Autori slika na `/o-teretani` i `/tim` u `docs/izvori.md` nisu provjereni.
- Git autor je `maximus@example.com`. Prije objave na GitHub zamijeniti GitHub noreply adresom.
