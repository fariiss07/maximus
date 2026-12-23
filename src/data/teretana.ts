// Jedino mjesto za podatke o teretani.
// Promijeni nešto ovdje i promijenit će se svugdje na stranici.

export const kontakt = {
  telefon: "033 000 000",
  telefonLink: "tel:+38733000000", // isti broj u međunarodnom obliku, za pozivanje klikom
  adresa: "Alipašina bb, Sarajevo",
  adresaOpis: "kod Zetre",
  email: "info@maximus.example", // izmišljena adresa za prikaz na stranici
};

export const radnoVrijeme = [
  { dani: "Pon - Pet", sati: "8 - 22" },
  { dani: "Subota", sati: "8 - 22" },
  { dani: "Nedjelja", sati: "8 - 18" },
  { dani: "Premium, svaki dan", sati: "0 - 24" },
];

// Oznake paketa u bazi. Pojedinačni treninzi nemaju oznaku, jer ne dobijaju kod.
export const paketi = ["obicna", "premium", "8treninga"] as const;
export type Paket = (typeof paketi)[number];

export const ikonice = ["muska", "zenska"] as const;
export type Ikonica = (typeof ikonice)[number];

export type Ponuda = {
  paket?: Paket;
  naziv: string;
  cijena: number; // u KM
  period?: string;
  opis: string;
  istaknuta?: boolean;
};

export const clanarine: Ponuda[] = [
  {
    paket: "obicna",
    naziv: "Obična",
    cijena: 50,
    period: "mjesečno",
    opis: "Pristup u redovnom radnom vremenu.",
  },
  {
    paket: "premium",
    naziv: "Premium",
    cijena: 60,
    period: "mjesečno",
    opis: "Pristup 0-24, svaki dan.",
    istaknuta: true,
  },
  {
    paket: "8treninga",
    naziv: "8 treninga",
    cijena: 30,
    opis: "Iskoristi ih bilo kad u roku od mjesec dana.",
  },
];

export const pojedinacniTreninzi: Ponuda[] = [
  { naziv: "1 trening", cijena: 6, opis: "Dođi i isprobaj teretanu." },
  { naziv: "2 treninga", cijena: 10, opis: "5 KM po treningu." },
  { naziv: "3 treninga", cijena: 13, opis: "Najniža cijena po pojedinačnom treningu." },
];

// Linkovi s # vode na dio početne stranice.
export const meni = [
  { naziv: "Početna", href: "/" },
  { naziv: "O teretani", href: "/o-teretani" },
  { naziv: "Upoznaj tim", href: "/tim" },
  { naziv: "Članarine", href: "/clanarine" },
  { naziv: "Proizvodi", href: "/proizvodi" },
  { naziv: "Kontakt", href: "/kontakt" },
];
