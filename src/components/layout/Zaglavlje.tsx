import Link from "next/link";
import { Suspense } from "react";
import KorisnikMeni from "@/components/racun/KorisnikMeni";
import Logo from "@/components/ui/Logo";
import PocetnaLink from "@/components/ui/PocetnaLink";
import { dajKorisnika } from "@/lib/korisnik";
import Meni from "./Meni";
import { stavkaStil } from "./stilovi";
import UclaniSeDugme from "./UclaniSeDugme";

// Dijelovi u <Suspense> zavise od prijave i stižu malo kasnije. Ostatak zaglavlja se vidi odmah.
export default function Zaglavlje() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-crna/85 backdrop-blur-sm">
      <div className="flex h-20 items-center justify-between px-4 md:px-8">
        <PocetnaLink aria-label="Maximus, početna">
          <Logo className="h-8 w-auto min-[360px]:h-10 sm:h-12 md:h-14" />
        </PocetnaLink>
        <div className="flex items-center gap-2 min-[360px]:gap-3 min-[375px]:gap-4 md:gap-6">
          <UclaniSeDugme />
          <Suspense>
            <Korisnik />
          </Suspense>
          <Meni
            prijava={
              <Suspense>
                <PrijavaStavka />
              </Suspense>
            }
          />
        </div>
      </div>
    </header>
  );
}

async function Korisnik() {
  const korisnik = await dajKorisnika();
  if (!korisnik) return null;
  return <KorisnikMeni ime={korisnik.name.split(" ")[0]} ikonica={korisnik.ikonica} admin={korisnik.uloga === "admin"} />;
}

async function PrijavaStavka() {
  if (await dajKorisnika()) return null;
  return (
    <li className="border-b border-linija">
      <Link href="/prijava" className={stavkaStil}>
        Prijava
      </Link>
    </li>
  );
}
