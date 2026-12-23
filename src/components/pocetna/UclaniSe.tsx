import Tabovi from "./Tabovi";

// Ista sekcija stoji na početnoj i na vrhu stranice /clanarine.
// "vrhStranice" pravi glavni naslov (h1) i ostavlja mjesto za zaglavlje. "children" ide ispod kartica.
type Props = { vrhStranice?: boolean; children?: React.ReactNode };

export default function UclaniSe({ vrhStranice, children }: Props) {
  const Naslov = vrhStranice ? "h1" : "h2";

  return (
    <section id="clanarine" className="bg-ugalj">
      <div className={`mx-auto max-w-7xl px-5 pb-20 md:px-8 lg:pb-32 ${vrhStranice ? "pt-32 lg:pt-40" : "pt-20 lg:pt-32"}`}>
        <Naslov className="naslov text-5xl md:text-7xl">Učlani se</Naslov>
        <p className="mb-10 mt-5 max-w-xl text-lg text-siva">
          Treniraš redovno ili samo ponekad? Izaberi mjesečnu članarinu ili plati samo treninge koji ti trebaju.
        </p>
        <Tabovi />
        <ul className="mt-10 flex flex-col gap-3 md:flex-row md:gap-10">
          {["Sve opcije uključuju pristup kompletno opremljenoj teretani", "Bez dugoročne obaveze"].map((tekst) => (
            <li key={tekst} className="flex gap-3">
              <svg viewBox="0 0 24 24" aria-hidden className="mt-0.5 size-5 shrink-0 fill-none stroke-zlatna stroke-3">
                <path d="M4 13L10 19L21 6" />
              </svg>
              {tekst}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}
