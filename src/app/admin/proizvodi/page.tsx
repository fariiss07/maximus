import type { Metadata } from "next";
import Link from "next/link";
import Akcija from "@/components/admin/Akcija";
import { karticaStil, malo, poljeStil } from "@/components/admin/stilovi";
import Tabela from "@/components/admin/Tabela";
import Dugme from "@/components/ui/Dugme";
import Forma from "@/components/ui/Forma";
import Polje from "@/components/ui/Polje";
import { kategorije, oblici, type Oblik } from "@/data/proizvodi";
import { sakrijProizvod, spremiProizvod } from "@/lib/admin-akcije";
import { dajProizvode } from "@/lib/admin-podaci";
import { uKM } from "@/lib/cijene";

export const metadata: Metadata = { title: "Proizvodi" };

const nazivOblika: Record<Oblik, string> = {
  tegla: "Tegla",
  bocica: "Bočica",
  kesica: "Kesica",
  boca: "Boca",
  sejker: "Šejker",
  rukavice: "Rukavice",
};

export default async function AdminProizvodi({ searchParams }: PageProps<"/admin/proizvodi">) {
  const { uredi } = await searchParams;
  const proizvodi = await dajProizvode();
  const izabran = proizvodi.find((p) => String(p.id) === uredi);

  return (
    <>
      <h1 className="naslov mb-6 text-4xl md:text-6xl">Proizvodi</h1>

      <div id="forma" className={`${karticaStil} mb-8`}>
        <h2 className="naslov mb-4 text-2xl">{izabran ? `Uredi: ${izabran.naziv}` : "Novi proizvod"}</h2>
        {/* "key": pri prelasku na drugi proizvod forma se napravi iznova. */}
        <Forma
          key={izabran?.id ?? "novi"}
          akcija={spremiProizvod.bind(null, izabran?.id ?? null)}
          zadrzi={Boolean(izabran)}
          className="grid gap-4 sm:grid-cols-2"
        >
          <Polje naziv="Naziv" ime="naziv" vrijednost={izabran?.naziv} />
          <Polje naziv="Količina" ime="kolicina" vrijednost={izabran?.kolicina} primjer="300 g" />
          <label className="text-sm font-semibold">
            Kategorija
            <select name="kategorija" defaultValue={izabran?.kategorija} className={poljeStil}>
              {kategorije.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.naziv}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Izgled slike
            <select name="oblik" defaultValue={izabran?.oblik} className={poljeStil}>
              {oblici.map((o) => (
                <option key={o} value={o}>
                  {nazivOblika[o]}
                </option>
              ))}
            </select>
          </label>
          <Polje
            naziv="Cijena u KM"
            ime="cijena"
            vrijednost={izabran && (izabran.cijena / 100).toFixed(2).replace(".", ",")}
            primjer="12,50"
          />
          <div className="sm:col-span-2">
            <Polje naziv="Opis" ime="opis" viseRedova vrijednost={izabran?.opis} />
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <Dugme>{izabran ? "Spremi izmjene" : "Dodaj proizvod"}</Dugme>
            {izabran && (
              <Link href="/admin/proizvodi" className={`${malo} min-h-12`}>
                Novi proizvod
              </Link>
            )}
          </div>
        </Forma>
      </div>

      <Tabela
        prazno="Nema proizvoda."
        kolone={["Naziv", "Količina", "Kategorija", "Cijena", "Katalog", "Radnje"]}
        redovi={proizvodi.map((p) => ({
          kljuc: p.id,
          celije: [
            <strong key="naziv">{p.naziv}</strong>,
            p.kolicina,
            kategorije.find((k) => k.id === p.kategorija)?.naziv,
            <span key="cijena" className="whitespace-nowrap">{uKM(p.cijena)}</span>,
            p.sakriven ? <span key="vidljiv" className="text-greska">sakriven</span> : "vidljiv",
            <div key="radnje" className="flex flex-wrap justify-end gap-2 lg:justify-start">
              <Link href={`/admin/proizvodi?uredi=${p.id}#forma`} className={malo}>
                Uredi
              </Link>
              <Akcija
                akcija={sakrijProizvod.bind(null, p.id, !p.sakriven)}
                potvrda={p.sakriven ? undefined : `Sakriti "${p.naziv}" iz kataloga?`}
              >
                {p.sakriven ? "Vrati" : "Sakrij"}
              </Akcija>
            </div>,
          ],
        }))}
      />
    </>
  );
}
