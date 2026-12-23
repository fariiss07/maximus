"use client"; // pamti izabranu kategoriju, pa se izvršava u pregledniku

import { useState } from "react";
import { kategorije, type Kategorija } from "@/data/proizvodi";
import Kartica from "./Kartica";
import type { Proizvod } from "./tip";

const filteri = [{ id: null, naziv: "Svi" }, ...kategorije];

// "clan" određuje server (stranica /proizvodi), ovdje se samo prikazuje.
export default function Katalog({ proizvodi, clan }: { proizvodi: Proizvod[]; clan: boolean }) {
  const [izabrana, setIzabrana] = useState<Kategorija | null>(null);
  // Redoslijed kao u kategorijama, a unutar njih kao pri upisu u bazu.
  const prikazani = kategorije
    .filter((k) => !izabrana || k.id === izabrana)
    .flatMap((k) => proizvodi.filter((p) => p.kategorija === k.id));

  return (
    <>
      <div role="group" aria-label="Kategorije" className="flex flex-wrap gap-2">
        {filteri.map((filter) => (
          <button
            key={filter.naziv}
            type="button"
            aria-pressed={filter.id === izabrana}
            onClick={() => setIzabrana(filter.id)}
            className={`rez min-h-11 cursor-pointer px-4 font-bold transition-colors ${
              filter.id === izabrana ? "bg-zlatna text-black" : "bg-ugalj text-siva hover:text-white"
            }`}
          >
            {filter.naziv}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {prikazani.map((p) => (
          <li key={p.id}>
            <Kartica proizvod={p} clan={clan} />
          </li>
        ))}
      </ul>
    </>
  );
}
