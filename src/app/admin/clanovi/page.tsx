import type { Metadata } from "next";
import Akcija from "@/components/admin/Akcija";
import { malo, poljeStil } from "@/components/admin/stilovi";
import Stranice from "@/components/admin/Stranice";
import Tabela from "@/components/admin/Tabela";
import { clanarine } from "@/data/teretana";
import { produziClanarinu } from "@/lib/admin-akcije";
import { dajClanove } from "@/lib/admin-podaci";
import { datum } from "@/lib/datum";

export const metadata: Metadata = { title: "Članovi" };

export default async function Clanovi({ searchParams }: PageProps<"/admin/clanovi">) {
  const upit = await searchParams;
  const pretraga = typeof upit.pretraga === "string" ? upit.pretraga.trim().slice(0, 100) : "";
  const status = upit.status === "aktivna" || upit.status === "istekla" ? upit.status : undefined;
  const broj = Math.min(Math.max(Math.trunc(Number(upit.stranica)) || 1, 1), 10_000);
  const { redovi, imaJos } = await dajClanove(pretraga, status, broj);

  return (
    <>
      <h1 className="naslov mb-6 text-4xl md:text-6xl">Članovi</h1>
      {/* Obična forma: pretraga i filter idu u adresu. "key" popuni polja kad se adresa promijeni. */}
      <form key={`${pretraga}|${status}`} action="/admin/clanovi" className="mb-6 flex flex-wrap items-end gap-3">
        <label className="min-w-0 flex-1 basis-60 text-sm font-semibold">
          Ime ili email
          <input type="search" name="pretraga" defaultValue={pretraga} maxLength={100} className={poljeStil} />
        </label>
        <label className="text-sm font-semibold">
          Status
          <select name="status" defaultValue={status ?? ""} className={poljeStil}>
            <option value="">Svi</option>
            <option value="aktivna">Aktivna</option>
            <option value="istekla">Istekla</option>
          </select>
        </label>
        <button type="submit" className={`${malo} min-h-12`}>
          Traži
        </button>
      </form>

      <Tabela
        prazno="Nema članova za ovu pretragu."
        kolone={["Ime", "Email", "Paket", "Početak", "Istek", "Dana", "Status", "Produženje"]}
        redovi={redovi.map((c) => ({
          kljuc: c.id,
          celije: [
            <strong key="ime">{c.ime}</strong>,
            c.email,
            clanarine.find((p) => p.paket === c.paket)?.naziv,
            datum(c.pocetak),
            datum(c.istek),
            c.dana,
            <span key="status" className={c.vazi ? "text-green-400" : "text-greska"}>
              {c.vazi ? "aktivna" : "istekla"}
            </span>,
            <Akcija
              key="produzi"
              akcija={produziClanarinu.bind(null, c.id, c.clanarinaId)}
              potvrda={`Produžiti članarinu za mjesec dana? Član: ${c.ime}.`}
            >
              + 1 mjesec
            </Akcija>,
          ],
        }))}
      />
      <Stranice putanja="/admin/clanovi" broj={broj} imaJos={imaJos} parametri={{ pretraga, status }} />
    </>
  );
}
