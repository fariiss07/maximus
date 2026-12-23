"use client"; // treba klikove, pa se izvršava u pregledniku

import Link from "next/link";
import { useRef } from "react";
import DrustveneIkone from "@/components/ui/DrustveneIkone";
import PocetnaLink from "@/components/ui/PocetnaLink";
import { meni } from "@/data/teretana";

const stavkaStil = "naslov block py-3 text-3xl transition-colors hover:text-zlatna";

// <dialog> je ugrađeni HTML prozor: sam rješava tipku Esc i drži tastaturu unutar menija.
// Animacija ulaska i izlaska je u globals.css (.meni).
export default function Meni() {
  const prozor = useRef<HTMLDialogElement>(null);
  const zatvori = () => prozor.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Otvori meni"
        aria-haspopup="dialog"
        onClick={() => prozor.current?.showModal()}
        className="flex size-12 cursor-pointer flex-col items-center justify-center gap-2"
      >
        <span className="h-0.5 w-8 bg-white" />
        <span className="h-0.5 w-8 bg-white" />
        <span className="h-0.5 w-8 bg-white" />
      </button>

      <dialog
        ref={prozor}
        aria-label="Meni"
        // Klik na sam <dialog>, a ne na sadržaj u njemu, znači klik pored menija.
        onClick={(dogadjaj) => dogadjaj.target === dogadjaj.currentTarget && zatvori()}
        className="meni fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-md bg-ugalj text-white"
      >
        <div className="flex min-h-full flex-col px-8 pb-10 pt-4">
          <button
            type="button"
            aria-label="Zatvori meni"
            onClick={zatvori}
            className="-mr-4 flex size-12 cursor-pointer items-center justify-center self-end hover:text-zlatna"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-8 stroke-current stroke-2">
              <path d="M4 4L20 20M20 4L4 20" />
            </svg>
          </button>
          <nav className="my-6">
            <ul>
              {meni.map((stavka) => (
                <li key={stavka.naziv} className="border-b border-linija">
                  {stavka.href === "/" ? (
                    <PocetnaLink onKlik={zatvori} className={stavkaStil}>
                      {stavka.naziv}
                    </PocetnaLink>
                  ) : (
                    <Link href={stavka.href} onClick={zatvori} className={stavkaStil}>
                      {stavka.naziv}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto">
            <DrustveneIkone />
          </div>
        </div>
      </dialog>
    </>
  );
}
