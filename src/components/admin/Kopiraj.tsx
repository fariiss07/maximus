"use client"; // koristi međuspremnik preglednika

import { useState } from "react";
import { malo } from "./stilovi";

export default function Kopiraj({ tekst }: { tekst: string }) {
  const [kopirano, setKopirano] = useState(false);

  async function kopiraj() {
    try {
      await navigator.clipboard.writeText(tekst);
      setKopirano(true);
      setTimeout(() => setKopirano(false), 2000);
    } catch {
      // Preglednik bez HTTPS-a ne da pristup međuspremniku, pa se kod ponudi za ručno kopiranje.
      window.prompt("Kopiraj kod:", tekst);
    }
  }

  return (
    <button type="button" onClick={kopiraj} className={malo} aria-live="polite">
      {kopirano ? "Kopirano" : "Kopiraj"}
    </button>
  );
}
