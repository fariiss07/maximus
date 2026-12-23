"use client"; // otvara prozor za potvrdu i poziva serversku funkciju

import { useRef, useState, useTransition } from "react";
import type { StanjeSlanja } from "@/lib/poruke";
import { malo } from "./stilovi";

type Props = {
  akcija: () => Promise<StanjeSlanja>; // serverska funkcija s već upisanim podacima (.bind)
  potvrda?: string; // pitanje prije izvršavanja. Bez njega se izvrši odmah.
  children: React.ReactNode;
};

export default function Akcija({ akcija, potvrda, children }: Props) {
  const prozor = useRef<HTMLDialogElement>(null);
  const [greska, setGreska] = useState("");
  const [ceka, pokreni] = useTransition();

  function izvrsi() {
    prozor.current?.close();
    setGreska("");
    pokreni(async () => {
      try {
        const odgovor = await akcija();
        if (!odgovor.uspjeh) setGreska(odgovor.poruka);
      } catch {
        setGreska("Nije uspjelo. Osvježi stranicu i pokušaj ponovo.");
      }
    });
  }

  return (
    <>
      <button type="button" disabled={ceka} className={malo} onClick={potvrda ? () => prozor.current?.showModal() : izvrsi}>
        {ceka ? "Sačekaj..." : children}
      </button>
      {greska && (
        <p role="alert" className="mt-2 text-sm text-greska">
          {greska}
        </p>
      )}
      {potvrda && (
        <dialog
          ref={prozor}
          aria-label="Potvrda"
          className="m-auto w-[min(24rem,calc(100%-2rem))] border border-linija bg-ugalj p-6 text-left text-base text-white backdrop:bg-black/70"
        >
          <p>{potvrda}</p>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" className={malo} onClick={() => prozor.current?.close()}>
              Odustani
            </button>
            <button
              type="button"
              className="rez min-h-11 cursor-pointer bg-zlatna px-5 text-sm font-bold text-black hover:bg-zlatna-svijetla"
              onClick={izvrsi}
            >
              Potvrdi
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
