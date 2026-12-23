import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import PrijavaForma from "@/components/racun/PrijavaForma";
import { dajKorisnika } from "@/lib/korisnik";

export const metadata: Metadata = {
  title: "Prijava",
  description: "Prijava na članski račun teretane Maximus.",
  alternates: { canonical: "/prijava" },
};

export default function Prijava() {
  return (
    <section className="mx-auto min-h-[85svh] max-w-lg px-5 pb-20 pt-32 md:pt-40">
      <h1 className="naslov text-5xl md:text-6xl">Prijava</h1>
      <p className="mb-10 mt-4 text-lg text-siva">Upiši email i lozinku svog članskog računa.</p>
      <PrijavaForma />
      <p className="mt-10 text-siva">
        Nemaš račun?{" "}
        <Link
          href="/clanarine#aktivacija"
          className="font-semibold text-zlatna underline underline-offset-4 hover:text-white"
        >
          Aktiviraj ga kodom s recepcije
        </Link>
      </p>
      <Suspense>
        <PreusmjeriPrijavljenog />
      </Suspense>
    </section>
  );
}

// Ko je već prijavljen, ne treba ovu stranicu.
async function PreusmjeriPrijavljenog() {
  if (await dajKorisnika()) redirect("/profil");
  return null;
}
