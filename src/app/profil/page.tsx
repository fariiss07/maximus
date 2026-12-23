import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import Ikonica from "@/components/racun/Ikonica";
import { clanarine } from "@/data/teretana";
import { POPUST_ZA_CLANOVE } from "@/lib/cijene";
import { dajClanarinu, dajKorisnika } from "@/lib/korisnik";

export const metadata: Metadata = { title: "Moj profil" };

export default function Profil() {
  return (
    <section className="mx-auto min-h-[85svh] max-w-4xl px-5 pb-20 pt-32 md:px-8 md:pt-40">
      <h1 className="naslov mb-10 text-5xl md:text-7xl">Moj profil</h1>
      <Suspense fallback={<p className="text-siva">Učitavanje...</p>}>
        <Podaci />
      </Suspense>
    </section>
  );
}

const datum = (d: Date) =>
  d.toLocaleDateString("bs-BA", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Sarajevo" });

async function Podaci() {
  const korisnik = await dajKorisnika();
  if (!korisnik) redirect("/prijava");

  const clanarina = await dajClanarinu(korisnik.id);
  const redovi = [
    ["Ime", korisnik.name],
    ["Email", korisnik.email],
    ["Paket", clanarine.find((c) => c.paket === clanarina?.paket)?.naziv ?? "Nemaš članarinu"],
    ...(clanarina ? [[clanarina.vazi ? "Važi do" : "Istekla", datum(clanarina.istek)]] : []),
  ];

  return (
    <div className="rez flex flex-col gap-8 bg-ugalj p-7 sm:flex-row sm:items-start md:p-10">
      <Ikonica vrsta={korisnik.ikonica} className="size-24 shrink-0" />
      <div className="min-w-0 flex-1">
        {clanarina?.vazi && (
          <p className="rez mb-6 inline-block bg-zlatna px-5 py-2 font-bold text-black">
            Aktivan član: {POPUST_ZA_CLANOVE}% popusta na proizvode
          </p>
        )}
        <dl className="grid gap-6 sm:grid-cols-2">
        {redovi.map(([naziv, vrijednost]) => (
          <div key={naziv}>
            <dt className="text-sm text-siva">{naziv}</dt>
            <dd className="mt-1 text-xl font-bold wrap-anywhere">{vrijednost}</dd>
          </div>
        ))}
        </dl>
      </div>
    </div>
  );
}
