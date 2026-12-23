import type { Metadata } from "next";
import { asc, eq } from "drizzle-orm";
import { Suspense } from "react";
import Katalog from "@/components/proizvodi/Katalog";
import UvodStranice from "@/components/ui/UvodStranice";
import { db } from "@/db";
import { proizvod } from "@/db/shema";
import { POPUST_ZA_CLANOVE } from "@/lib/cijene";
import { dajClanarinu, dajKorisnika } from "@/lib/korisnik";
import slika from "@/slike/sipka-s-tegovima.jpg";

export const metadata: Metadata = {
  title: "Proizvodi",
  description: "Suplementi, hrana i oprema koje možeš kupiti na recepciji teretane Maximus u Sarajevu.",
  alternates: { canonical: "/proizvodi" },
};

export default function Proizvodi() {
  return (
    <>
      <UvodStranice slika={slika} naslov="Proizvodi" dugme="Pogledaj ponudu" cilj="katalog">
        Sve što vidiš ovdje možeš kupiti na recepciji naše teretane. Članovi uz pokazan profil na recepciji dobijaju{" "}
        {POPUST_ZA_CLANOVE}% popusta.
      </UvodStranice>
      <section id="katalog" className="mx-auto min-h-[80svh] max-w-7xl px-4 py-12 md:px-8 lg:py-20">
        <h2 className="sr-only">Ponuda</h2>
        <Suspense fallback={<p className="text-siva">Učitavanje...</p>}>
          <Ponuda />
        </Suspense>
        <p className="mt-10 text-xs text-siva">Ocjene su primjer za potrebe demo projekta.</p>
      </section>
    </>
  );
}

// Članarina se provjerava na serveru, pri svakom otvaranju.
async function Ponuda() {
  const korisnik = await dajKorisnika();
  const clanarina = korisnik ? await dajClanarinu(korisnik.id) : undefined;
  const proizvodi = await db.select().from(proizvod).where(eq(proizvod.sakriven, false)).orderBy(asc(proizvod.id));
  return <Katalog proizvodi={proizvodi} clan={clanarina?.vazi ?? false} />;
}
