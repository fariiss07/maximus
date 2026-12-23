"use client";

import { useState, useTransition } from "react";
import type { StanjeSlanja } from "@/lib/poruke";

type Props = {
  akcija: (podaci: FormData) => Promise<StanjeSlanja>; // serverska funkcija iz src/lib/poruke.ts
  children: React.ReactNode;
  className?: string;
};

// Šalje polja serveru i ispisuje odgovor. Upisano se briše samo ako je slanje uspjelo.
export default function Forma({ akcija, children, className }: Props) {
  const [stanje, setStanje] = useState<StanjeSlanja>();
  const [ceka, pokreni] = useTransition();

  return (
    <form
      method="post"
      onSubmit={(dogadjaj) => {
        dogadjaj.preventDefault(); // spriječi ponovno učitavanje stranice
        const forma = dogadjaj.currentTarget;
        const podaci = new FormData(forma);
        setStanje(undefined);
        pokreni(async () => {
          try {
            const odgovor = await akcija(podaci);
            setStanje(odgovor);
            if (odgovor.uspjeh) forma.reset();
          } catch {
            setStanje({ uspjeh: false, poruka: "Slanje nije uspjelo. Provjeri internet i pokušaj ponovo." });
          }
        });
      }}
    >
      {/* Dok traje slanje, polja i dugme su isključeni. */}
      <fieldset disabled={ceka} className={className}>
        {children}
      </fieldset>
      <p
        role="status"
        className={`mt-4 text-sm empty:mt-0 ${
          stanje?.uspjeh ? "text-zlatna-svijetla svijetlo:text-zlatna-tamna" : "text-greska svijetlo:text-greska-tamna"
        }`}
      >
        {ceka ? "Šaljem..." : stanje?.poruka}
      </p>
    </form>
  );
}
