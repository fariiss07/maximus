import type { Metadata } from "next";
import Podaci from "@/components/kontakt/Podaci";
import RadnoVrijeme from "@/components/kontakt/RadnoVrijeme";
import Pitanje from "@/components/ui/Pitanje";
import UvodStranice from "@/components/ui/UvodStranice";
import slika from "@/slike/bucice.jpg";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Radno vrijeme, telefon, adresa i mapa teretane Maximus u Sarajevu.",
  alternates: { canonical: "/kontakt" },
};

export default function Kontakt() {
  return (
    <>
      <UvodStranice slika={slika} naslov="Ostanimo u kontaktu" dugme="Kontakt podaci" cilj="podaci">
        Imaš pitanje o članarini, treninzima ili radnom vremenu? Nazovi nas, piši nam ili svrati na recepciju.
        Teretana je u Alipašinoj, kod Zetre. Rado ćemo ti pomoći da napraviš prvi korak.
      </UvodStranice>
      <RadnoVrijeme />
      <Podaci />
      <Pitanje id="pitanje" svijetla />
    </>
  );
}
