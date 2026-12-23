import type { Metadata } from "next";
import Link from "next/link";
import Akcija from "@/components/admin/Akcija";
import Kopiraj from "@/components/admin/Kopiraj";
import { karticaStil, poljeStil } from "@/components/admin/stilovi";
import Stranice from "@/components/admin/Stranice";
import Tabela from "@/components/admin/Tabela";
import Dugme from "@/components/ui/Dugme";
import Forma from "@/components/ui/Forma";
import { clanarine } from "@/data/teretana";
import { napraviNoveKodove, ponistiKod } from "@/lib/admin-akcije";
import { dajKodove } from "@/lib/admin-podaci";
import { datum } from "@/lib/datum";
import { NAJVISE_KODOVA } from "@/lib/kodovi";

export const metadata: Metadata = { title: "Kodovi" };

const statusi = [
  { id: undefined, naziv: "Svi" },
  { id: "slobodan", naziv: "Neiskorišteni" },
  { id: "iskoristen", naziv: "Iskorišteni" },
  { id: "ponisten", naziv: "Poništeni" },
] as const;
const oznake = { slobodan: "neiskorišten", iskoristen: "iskorišten", ponisten: "poništen" };

export default async function Kodovi({ searchParams }: PageProps<"/admin/kodovi">) {
  const upit = await searchParams;
  const status = statusi.find((s) => s.id === upit.status)?.id;
  const broj = Math.min(Math.max(Math.trunc(Number(upit.stranica)) || 1, 1), 10_000);
  const { redovi, imaJos } = await dajKodove(status, broj);

  return (
    <>
      <h1 className="naslov mb-6 text-4xl md:text-6xl">Kodovi</h1>

      <div className={`${karticaStil} mb-8`}>
        <Forma akcija={napraviNoveKodove} className="flex flex-wrap items-end gap-4">
          <label className="text-sm font-semibold">
            Paket
            <select name="paket" className={poljeStil}>
              {clanarine.map((c) => (
                <option key={c.paket} value={c.paket}>
                  {c.naziv}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Količina
            <input type="number" name="kolicina" min={1} max={NAJVISE_KODOVA} defaultValue={1} required className={poljeStil} />
          </label>
          <Dugme>Napravi kodove</Dugme>
        </Forma>
      </div>

      <div className="mb-4 flex flex-wrap gap-4 text-sm font-semibold">
        {statusi.map((s) => (
          <Link
            key={s.naziv}
            href={s.id ? `/admin/kodovi?status=${s.id}` : "/admin/kodovi"}
            aria-current={s.id === status ? "true" : undefined}
            className={`py-2 ${s.id === status ? "text-zlatna underline underline-offset-4" : "text-siva hover:text-white"}`}
          >
            {s.naziv}
          </Link>
        ))}
      </div>

      <Tabela
        prazno="Nema kodova."
        kolone={["Kod", "Paket", "Status", "Kreiran", "Iskoristio", "Kada", "Radnje"]}
        redovi={redovi.map((k) => ({
          kljuc: k.id,
          celije: [
            <code key="kod" className="whitespace-nowrap font-bold">{k.kod}</code>,
            clanarine.find((c) => c.paket === k.paket)?.naziv,
            oznake[k.status],
            datum(k.kreiran),
            k.iskoristio ?? "-",
            k.iskoristenKada ? datum(k.iskoristenKada) : "-",
            k.status === "slobodan" ? (
              <div key="radnje" className="flex flex-wrap justify-end gap-2 lg:justify-start">
                <Kopiraj tekst={k.kod} />
                <Akcija akcija={ponistiKod.bind(null, k.id)} potvrda={`Poništiti kod ${k.kod}? Više se neće moći iskoristiti.`}>
                  Poništi
                </Akcija>
              </div>
            ) : (
              "-"
            ),
          ],
        }))}
      />
      <Stranice putanja="/admin/kodovi" broj={broj} imaJos={imaJos} parametri={{ status }} />
    </>
  );
}
