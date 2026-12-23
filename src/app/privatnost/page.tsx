import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privatnost",
  description: "Koje podatke čuva stranica Maximus, zašto ih čuva i kako tražiti da se obrišu.",
  alternates: { canonical: "/privatnost" },
};

const dijelovi = [
  {
    naslov: "Članski račun",
    tekst: "Ime i prezime, email, izabranu ikonicu, lozinku (samo kao nečitljiv zapis), članarine i iskorišteni aktivacijski kod. Trebaju nam da se možeš prijaviti, vidjeti članarinu i dobiti popust.",
  },
  {
    naslov: "Kontakt forma",
    tekst: "Ime, email, telefon (ako ga upišeš) i poruku, da ti možemo odgovoriti. Obavijest o poruci može stići i na email vlasnika.",
  },
  {
    naslov: "Prijava na novosti",
    tekst: "Email adresu, koja se ne upisuje u bazu nego stiže vlasniku na email.",
  },
  {
    naslov: "Sigurnost",
    tekst: "IP adresu i podatke o pregledniku, da zaštitimo prijavu i forme od zloupotrebe.",
  },
  {
    naslov: "Kolačići i vanjske usluge",
    tekst: "Koristimo samo kolačić koji te drži prijavljenim, bez praćenja i oglasa. Stranica radi na Vercelu, baza je na Neonu, a email šalje Resend. Mapa na stranici Kontakt dolazi od Googlea, koji može postaviti svoje kolačiće.",
  },
];

export default function Privatnost() {
  return (
    <section className="mx-auto min-h-[85svh] max-w-3xl px-5 pb-20 pt-32 md:pt-40">
      <h1 className="naslov text-5xl md:text-6xl">Privatnost</h1>
      <p className="mt-4 text-lg text-siva">
        Ovo je demo projekat, a teretana Maximus je izmišljena. Nemoj upisivati osjetljive podatke niti lozinku koju
        koristiš drugdje.
      </p>
      {dijelovi.map(({ naslov, tekst }) => (
        <div key={naslov} className="mt-10">
          <h2 className="naslov text-2xl">{naslov}</h2>
          <p className="mt-3 leading-relaxed text-siva">{tekst}</p>
        </div>
      ))}
      <div className="mt-10">
        <h2 className="naslov text-2xl">Brisanje podataka</h2>
        <p className="mt-3 leading-relaxed text-siva">
          Možeš tražiti da obrišemo tvoj račun i poruke. Pošalji zahtjev kroz{" "}
          <Link href="/kontakt#pitanje" className="text-zlatna underline underline-offset-4 hover:text-white">
            kontakt formu
          </Link>{" "}
          i upiši email na koji se podaci odnose.
        </p>
      </div>
    </section>
  );
}
