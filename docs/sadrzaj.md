# Sadržaj

Tekstovi sekcija su u komponentama u `src/components/pocetna/`. Podaci (cijene, radno vrijeme, kontakt, stavke menija) su u `src/data/teretana.ts`.

## Početna, redom
1. Zaglavlje: logo, "Učlani se", hamburger. Uvijek vidljivo.
2. Uvod: video preko cijelog ekrana, "IZGRADI SVOJU SNAGU".
3. "Dođi, treniraj s nama" (`#o-teretani`): tekst, dugme na članarine, slika.
4. "Učlani se" (`#clanarine`): tabovi Članarine i Pojedinačni treninzi. Premium je istaknut.
5. "Imaš pitanje?" (`#kontakt`): link na česta pitanja i forma (`src/components/ui/Pitanje.tsx`, ista i na `/kontakt`).
6. Dno: logo, linkovi, radno vrijeme, kontakt, prijava na novosti.

## /o-teretani
1. Uvod: zajednička komponenta `src/components/ui/UvodStranice.tsx` (koristit će je i druge stranice). "Istraži" skrola na sadržaje.
2. Sadržaji (`#sadrzaji`): 9 stavki s ikonicama (`src/components/o-teretani/Sadrzaji.tsx`).
3. "Pridruži nam se danas": dugme na `/clanarine`.

## /tim
1. Uvod (`UvodStranice`): "Upoznaj nas" skrola na ljude, "Istraži teretanu" vodi na `/o-teretani`.
2. "Ljudi iza Maximusa" (`#ljudi`): tri kartice, podaci u `src/data/tim.ts`.
3. "Pridruži se timu": dugme provjerava server (`src/components/tim/WhatsAppDugme.tsx`). Aktivan Premium: link iz `WHATSAPP_GROUP_URL`, ili "Grupa uskoro". Ostali: "Postani premium član".

## /kontakt
1. Uvod, "Kontakt podaci" skrola na podatke.
2. Radno vrijeme i slika.
3. Kontakt (`#podaci`): email, telefon, adresa, "Prikaži put" (novi tab) i Google mapa bez ključa.
4. "Imaš pitanje?" (`#pitanje`) na bež pozadini.

## /cesta-pitanja
Uvod, 8 pitanja (`src/components/cesta-pitanja/Pitanja.tsx`) i "Pošalji nam pitanje" na `/kontakt#pitanje`.

## /clanarine
1. "Učlani se": ista komponenta kao na početnoj (`UclaniSe`), s dugmetom "Kako postati član?". Kartice se blago pomjeraju uz skrol (`.lebdi` u `globals.css`).
2. "Želiš postati član naše teretane?" (`#kako-postati-clan`): četiri koraka.
3. "Aktiviraj svoj račun" (`#aktivacija`): forma, ili link na profil ako je član već prijavljen.

Dugmad "Učlani se" i stavka "Članarine" vode ovdje. "Pogledaj naš plan" na početnoj skrola do cijena na početnoj.

## Zaglavlje
"Učlani se" se ne vidi na `/clanarine`. Prijavljen član vidi ikonicu, prvo ime i meni "Moj profil" / "Odjavi se".

## Meni
Stavka "Prijava" se vidi samo kad niko nije prijavljen.
Izlazi zdesna. Zatvara se na X, Esc i klik pored menija. Stavke s vlastitom stranicom koje još ne postoje vode na "Uskoro".
Društvene ikonice nisu linkovi, jer profili ne postoje.

## /proizvodi
1. Uvod (`UvodStranice`): "Pogledaj ponudu" skrola na katalog.
2. Katalog (`#katalog`): filter po kategorijama i kartice (`src/components/proizvodi/`). Samo pregled, kupuje se na recepciji. Cijene za članove vidi `docs/baza.md`.
3. Napomena da su ocjene primjer.
