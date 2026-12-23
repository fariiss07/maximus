import Link from "next/link";
import Dugme from "@/components/ui/Dugme";
import { clanarine, pojedinacniTreninzi, radnoVrijeme } from "@/data/teretana";

// Cijene i radno vrijeme dolaze iz src/data/teretana.ts, pa se odgovori sami ažuriraju.
const paket = (oznaka: string) => clanarine.find((c) => c.paket === oznaka)!;
const obicna = paket("obicna");
const premium = paket("premium");
const osam = paket("8treninga");

const sati = radnoVrijeme.map((red) => `${red.dani}: ${red.sati}`).join("; ");
const pojedinacni = pojedinacniTreninzi.map((p) => `${p.naziv} ${p.cijena} KM`).join(", ");

const linkStil = "text-zlatna underline underline-offset-4 hover:text-zlatna-svijetla";

const pitanja: { pitanje: string; odgovor: React.ReactNode }[] = [
  {
    pitanje: "Kako postati član?",
    odgovor: (
      <>
        Dođi na recepciju, izaberi paket i plati. Dobit ćeš aktivacijski kod kojim na stranici{" "}
        <Link href="/clanarine#aktivacija" className={linkStil}>
          Članarine
        </Link>{" "}
        otvaraš svoj online račun.
      </>
    ),
  },
  {
    pitanje: "Šta je aktivacijski kod?",
    odgovor:
      "Kod u obliku MAX-XXXX-XXXX koji dobiješ na recepciji nakon uplate. Može se iskoristiti samo jednom. Članarina važi mjesec dana od dana kada aktiviraš račun.",
  },
  {
    pitanje: "Koja je razlika između Obične i Premium članarine?",
    odgovor: `${obicna.naziv} košta ${obicna.cijena} KM mjesečno i daje pristup u redovnom radnom vremenu. ${premium.naziv} košta ${premium.cijena} KM mjesečno, daje pristup 0-24 svaki dan i WhatsApp zajednicu za premium članove.`,
  },
  {
    pitanje: "Kako vrijedi paket od 8 treninga?",
    odgovor: `Košta ${osam.cijena} KM. Osam treninga iskoristi kad ti odgovara, u roku od mjesec dana od aktivacije računa.`,
  },
  {
    pitanje: "Mogu li platiti samo pojedinačne treninge?",
    odgovor: `Možeš: ${pojedinacni}. Za njih ti ne treba aktivacijski kod ni online račun.`,
  },
  {
    pitanje: "Koje je radno vrijeme?",
    odgovor: `${sati}.`,
  },
  {
    pitanje: "Kako se plaća?",
    odgovor: "Članarine i treninge plaćaš na recepciji. Online plaćanje ne postoji.",
  },
  {
    pitanje: "Šta ponijeti na prvi trening?",
    odgovor: "Udobnu odjeću, čiste patike za teretanu, peškir i bocu vode.",
  },
];

export default function Pitanja() {
  return (
    <section id="pitanja" className="mx-auto max-w-3xl px-5 py-20 md:px-8 lg:py-28">
      <h2 className="sr-only">Pitanja i odgovori</h2>
      {/* <details> se sam otvara klikom, Enterom i razmaknicom. */}
      <div className="border-t border-linija">
        {pitanja.map(({ pitanje, odgovor }) => (
          <details key={pitanje} className="group border-b border-linija">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold hover:text-zlatna md:text-xl [&::-webkit-details-marker]:hidden">
              <h3>{pitanje}</h3>
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="size-6 shrink-0 stroke-zlatna stroke-3 transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                <path d="M12 4V20M4 12H20" />
              </svg>
            </summary>
            <p className="pb-6 pr-10 leading-relaxed text-siva">{odgovor}</p>
          </details>
        ))}
      </div>
      <div className="mt-12 text-center">
        <p className="mb-6 text-lg">Nisi našao odgovor?</p>
        <Dugme href="/kontakt#pitanje">Pošalji nam pitanje</Dugme>
      </div>
    </section>
  );
}
