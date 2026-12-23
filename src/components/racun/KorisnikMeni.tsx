"use client"; // otvara meni i odjavljuje, pa se izvršava u pregledniku

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import type { Ikonica as Vrsta } from "@/data/teretana";
import { authKlijent } from "@/lib/auth-klijent";
import Ikonica from "./Ikonica";

const stavka = "block w-full cursor-pointer px-5 py-3 text-left font-semibold hover:bg-crna hover:text-zlatna";

// Ikonica i ime u zaglavlju. "popover" je ugrađeni HTML meni: sam se zatvara na Esc i klik pored.
export default function KorisnikMeni({ ime, ikonica, admin }: { ime: string; ikonica: Vrsta; admin: boolean }) {
  const meni = useRef<HTMLDivElement>(null);
  const router = useRouter();

  async function odjaviSe() {
    const { error } = await authKlijent.signOut();
    if (error) return alert("Odjava nije uspjela. Pokušaj ponovo.");
    meni.current?.hidePopover();
    router.push("/");
    router.refresh(); // server ponovo iscrta zaglavlje, sad bez imena
  }

  return (
    <>
      {/* Na mobitelu je ime ispod ikonice, a na većem ekranu pored nje. */}
      <button
        type="button"
        popoverTarget="korisnik-meni"
        className="flex min-h-12 cursor-pointer flex-col items-center justify-center gap-1 hover:text-zlatna md:flex-row md:gap-3"
      >
        <Ikonica vrsta={ikonica} className="size-7 shrink-0 md:size-9" />
        <span className="sr-only">Moj račun: </span>
        <span className="max-w-12 truncate min-[360px]:max-w-14 text-xs font-semibold md:max-w-40 md:text-base">{ime}</span>
      </button>
      <div
        ref={meni}
        id="korisnik-meni"
        popover="auto"
        className="fixed inset-auto right-4 top-20 m-0 w-52 border border-linija bg-ugalj py-2 text-white md:right-8"
      >
        <Link href="/profil" onClick={() => meni.current?.hidePopover()} className={stavka}>
          Moj profil
        </Link>
        {/* Samo prečica. Pristup stranicama provjerava server (src/lib/admin.ts). */}
        {admin && (
          <Link href="/admin" onClick={() => meni.current?.hidePopover()} className={stavka}>
            Admin panel
          </Link>
        )}
        <button type="button" onClick={odjaviSe} className={stavka}>
          Odjavi se
        </button>
      </div>
    </>
  );
}
