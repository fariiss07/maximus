import type { Ponuda } from "@/data/teretana";

// Istaknuta ponuda (Premium) ima zlatnu pozadinu i crn tekst.
export default function KarticaCijene({ ponuda }: { ponuda: Ponuda }) {
  const { naziv, cijena, period, opis, istaknuta } = ponuda;

  return (
    <article className={`rez p-7 lg:p-9 ${istaknuta ? "bg-zlatna text-black" : "bg-crna"}`}>
      <h3 className="naslov text-2xl">{naziv}</h3>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
        <span className={`naslov text-7xl lg:text-8xl ${istaknuta ? "" : "text-zlatna"}`}>{cijena}</span>
        <span className="naslov text-2xl">KM</span>
        {period && <span className={istaknuta ? "" : "text-siva"}>{period}</span>}
      </p>
      <p className={`mt-4 text-lg ${istaknuta ? "font-semibold" : "text-siva"}`}>{opis}</p>
    </article>
  );
}
