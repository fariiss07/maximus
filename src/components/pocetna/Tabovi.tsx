"use client"; // pamti koji je tab otvoren, pa se izvršava u pregledniku

import { useState } from "react";
import { clanarine, pojedinacniTreninzi } from "@/data/teretana";
import KarticaCijene from "./KarticaCijene";

const tabovi = [
  { id: "clanarine", naziv: "Članarine", ponude: clanarine },
  { id: "treninzi", naziv: "Pojedinačni treninzi", ponude: pojedinacniTreninzi },
];

export default function Tabovi() {
  const [aktivan, setAktivan] = useState(0); // 0 = prvi tab je otvoren na početku

  // Strelice lijevo i desno mijenjaju tab (za korisnike tastature).
  function naTipku(dogadjaj: React.KeyboardEvent) {
    if (dogadjaj.key !== "ArrowLeft" && dogadjaj.key !== "ArrowRight") return;
    const novi = aktivan === 0 ? 1 : 0;
    setAktivan(novi);
    document.getElementById(`tab-${tabovi[novi].id}`)?.focus();
  }

  return (
    <>
      <div role="tablist" aria-label="Vrsta ponude" onKeyDown={naTipku} className="flex border-b border-linija">
        {tabovi.map((tab, i) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={i === aktivan}
            aria-controls={`panel-${tab.id}`}
            tabIndex={i === aktivan ? 0 : -1}
            onClick={() => setAktivan(i)}
            className={`-mb-px cursor-pointer border-b-4 px-4 py-4 font-bold transition-colors md:px-8 md:text-lg ${
              i === aktivan ? "border-zlatna text-white" : "border-transparent text-siva hover:text-white"
            }`}
          >
            {tab.naziv}
          </button>
        ))}
      </div>

      {tabovi.map((tab, i) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={i !== aktivan}
          className="mt-8"
        >
          <div className="grid gap-5 md:grid-cols-3">
            {tab.ponude.map((ponuda) => (
              <KarticaCijene key={ponuda.naziv} ponuda={ponuda} />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
