import type { Metadata } from "next";
import Akcija from "@/components/admin/Akcija";
import { karticaStil } from "@/components/admin/stilovi";
import Stranice from "@/components/admin/Stranice";
import { oznaciProcitano } from "@/lib/admin-akcije";
import { dajPoruke } from "@/lib/admin-podaci";
import { datum } from "@/lib/datum";

export const metadata: Metadata = { title: "Poruke" };

export default async function Poruke({ searchParams }: PageProps<"/admin/poruke">) {
  const upit = await searchParams;
  const broj = Math.min(Math.max(Math.trunc(Number(upit.stranica)) || 1, 1), 10_000);
  const { redovi, imaJos } = await dajPoruke(broj);

  return (
    <>
      <h1 className="naslov mb-6 text-4xl md:text-6xl">Poruke</h1>
      {redovi.length === 0 && <p className="text-siva">Nema poruka.</p>}
      <ul className="space-y-3">
        {redovi.map((p) => (
          <li key={p.id} className={`${karticaStil} ${p.procitana ? "" : "border-l-4 border-zlatna"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold wrap-anywhere">{p.ime}</h2>
              <p className="text-sm text-siva">
                {datum(p.kreirana)} · {p.procitana ? "pročitana" : <strong className="text-zlatna">nepročitana</strong>}
              </p>
            </div>
            <p className="text-sm text-siva wrap-anywhere">
              {p.email}
              {p.telefon && ` · ${p.telefon}`}
            </p>
            <p className="my-4 whitespace-pre-line wrap-anywhere">{p.tekst}</p>
            {!p.procitana && <Akcija akcija={oznaciProcitano.bind(null, p.id)}>Označi kao pročitano</Akcija>}
          </li>
        ))}
      </ul>
      <Stranice putanja="/admin/poruke" broj={broj} imaJos={imaJos} />
    </>
  );
}
