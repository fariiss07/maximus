import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import AktivacijaForma from "@/components/clanarine/AktivacijaForma";
import Koraci from "@/components/clanarine/Koraci";
import UclaniSe from "@/components/pocetna/UclaniSe";
import Dugme from "@/components/ui/Dugme";
import { dajKorisnika } from "@/lib/korisnik";

export const metadata: Metadata = {
  title: "Članarine",
  description: "Članarine i pojedinačni treninzi u teretani Maximus, te aktivacija online računa.",
  alternates: { canonical: "/clanarine" },
};

export default function Clanarine() {
  return (
    <>
      <div className="lebdi">
        <UclaniSe vrhStranice>
          <div className="mt-12">
            <Dugme href="#kako-postati-clan">Kako postati član?</Dugme>
          </div>
        </UclaniSe>
      </div>
      <Koraci />
      <section id="aktivacija" className="bg-ugalj">
        <div className="mx-auto min-h-[70svh] max-w-4xl px-5 py-20 md:px-8 lg:py-32">
          <h2 className="naslov mb-10 text-4xl md:text-6xl">Aktiviraj svoj račun</h2>
          {/* Suspense: ostatak stranice se prikaže odmah, a ovaj dio kad server provjeri prijavu. */}
          <Suspense fallback={<p className="text-siva">Učitavanje...</p>}>
            <Aktivacija />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function Aktivacija() {
  const korisnik = await dajKorisnika();
  if (korisnik)
    return (
      <>
        <p className="mb-8 text-lg text-siva">Već si prijavljen na svoj račun ({korisnik.email}).</p>
        <Dugme href="/profil">Moj profil</Dugme>
      </>
    );

  return (
    <>
      <AktivacijaForma />
      <p className="mt-10 text-siva">
        Već imaš račun?{" "}
        <Link href="/prijava" className="font-semibold text-zlatna underline underline-offset-4 hover:text-white">
          Prijavi se
        </Link>
      </p>
    </>
  );
}
