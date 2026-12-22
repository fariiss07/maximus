import Tabovi from "./Tabovi";

export default function UclaniSe() {
  return (
    <section id="clanarine" className="bg-ugalj">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-32">
        <h2 className="naslov text-5xl md:text-7xl">Učlani se</h2>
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
      </div>
    </section>
  );
}
