"use client"; // treba klikove, pa se izvršava u pregledniku

import Link from "next/link";
import { useRef } from "react";
import DrustveneIkone from "@/components/ui/DrustveneIkone";
import PocetnaLink from "@/components/ui/PocetnaLink";
import { meni } from "@/data/teretana";
import { stavkaStil } from "./stilovi";

// <dialog> je ugrađeni HTML prozor: sam rješava tipku Esc i drži tastaturu unutar menija.
// Animacija ulaska i izlaska je u globals.css (.meni).
// "prijava" je dodatna stavka koju zaglavlje pošalje samo kad niko nije prijavljen.
export default function Meni({ prijava }: { prijava: React.ReactNode }) {
  const prozor = useRef<HTMLDialogElement>(null);
  const zatvori = () => prozor.current?.close();

  // Klik pored menija je klik na sam <dialog>. Zatvara ga i klik na bilo koji link u njemu.
  function naKlik(dogadjaj: React.MouseEvent<HTMLDialogElement>) {
    const cilj = dogadjaj.target as Element;
    if (cilj === dogadjaj.currentTarget || cilj.closest("a")) zatvori();
  }

  return (
    <>
      <button
        type="button"
        aria-label="Otvori meni"
        aria-haspopup="dialog"
        onClick={() => prozor.current?.showModal()}
        className="-mr-1 flex size-10 cursor-pointer flex-col items-center justify-center gap-1.5 md:size-12 md:gap-2"
      >
        <span className="h-0.5 w-7 bg-white md:w-8" />
        <span className="h-0.5 w-7 bg-white md:w-8" />
        <span className="h-0.5 w-7 bg-white md:w-8" />
      </button>

      <dialog
        ref={prozor}
        aria-label="Meni"
        onClick={naKlik}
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
                    <PocetnaLink className={stavkaStil}>
                      {stavka.naziv}
                    </PocetnaLink>
                  ) : (
                    <Link href={stavka.href} className={stavkaStil}>
                      {stavka.naziv}
                    </Link>
                  )}
                </li>
              ))}
              {prijava}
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
