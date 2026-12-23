import { cijenaZaClana, POPUST_ZA_CLANOVE, uKM } from "@/lib/cijene";
import SlikaProizvoda from "./SlikaProizvoda";
import type { Proizvod } from "./tip";

const zvijezda = "M10 1L12.6 7H19L14 11.2L15.8 18L10 14.2L4.2 18L6 11.2L1 7H7.4Z";

function Zvjezdice() {
  return (
    <svg viewBox="0 0 100 20" aria-hidden className="h-4 w-20 fill-current">
      {[0, 20, 40, 60, 80].map((x) => (
        <path key={x} d={zvijezda} transform={`translate(${x} 0)`} />
      ))}
    </svg>
  );
}

export default function Kartica({ proizvod, clan }: { proizvod: Proizvod; clan: boolean }) {
  const { naziv, kolicina, opis, cijena, ocjena, brojOcjena, oblik, slika } = proizvod;
  const ocjenaTekst = (ocjena / 10).toFixed(1).replace(".", ",");

  return (
    <article className="rez flex h-full flex-col bg-ugalj">
      <SlikaProizvoda oblik={oblik} naziv={naziv} slika={slika} />
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="naslov text-lg hyphens-auto wrap-anywhere sm:text-2xl">{naziv}</h3>
        <p className="text-sm text-siva">{kolicina}</p>
        <p className="mt-2 text-sm leading-relaxed text-siva">{opis}</p>

        <div className="mt-auto pt-4">
          {/* Proizvod dodan u panelu nema ocjena, pa se zvjezdice ne prikazuju. */}
          {brojOcjena > 0 && (
          <p className="flex flex-wrap items-center gap-x-2 text-sm">
            <span className="sr-only">
              Ocjena {ocjenaTekst} od 5, broj ocjena: {brojOcjena}
            </span>
            {/* Dva reda zvjezdica: sive ispod, zlatne preko njih do visine ocjene. */}
            <span aria-hidden className="relative inline-block text-linija">
              <Zvjezdice />
              <span className="absolute inset-y-0 left-0 overflow-hidden text-zlatna" style={{ width: `${ocjena * 2}%` }}>
                <Zvjezdice />
              </span>
            </span>
            <span aria-hidden className="text-siva">
              {ocjenaTekst} ({brojOcjena})
            </span>
          </p>
          )}

          {clan ? (
            <div className="mt-2">
              <p>
                <span className="sr-only">Redovna cijena: </span>
                <s className="text-siva decoration-red-500 decoration-2">{uKM(cijena)}</s>
              </p>
              <p className="flex flex-wrap items-center gap-x-2">
                <span className="sr-only">Tvoja cijena: </span>
                <strong className="whitespace-nowrap text-xl text-green-400 sm:text-2xl">{uKM(cijenaZaClana(cijena))}</strong>
                <span className="bg-green-400 px-1.5 text-xs font-bold text-black">-{POPUST_ZA_CLANOVE}%</span>
              </p>
            </div>
          ) : (
            <div className="mt-2">
              <p className="text-xl font-bold sm:text-2xl">{uKM(cijena)}</p>
              <p className="text-sm text-siva">Za članove: {uKM(cijenaZaClana(cijena))}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
