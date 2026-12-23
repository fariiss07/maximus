import type { Metadata } from "next";
import Ljudi from "@/components/tim/Ljudi";
import PridruziSeTimu from "@/components/tim/PridruziSeTimu";
import UvodStranice from "@/components/ui/UvodStranice";
import slika from "@/slike/ekipa.jpg";

export const metadata: Metadata = {
  title: "Upoznaj tim",
  description: "Upoznaj ljude koji stoje iza teretane Maximus u Sarajevu.",
  alternates: { canonical: "/tim" },
};

export default function Tim() {
  return (
    <>
      <UvodStranice
        slika={slika}
        naslov="Upoznaj tim"
        dugme="Upoznaj nas"
        cilj="ljudi"
        citavaNaTelefonu
        drugo={{ naziv: "Istraži teretanu", href: "/o-teretani" }}
      >
        Upoznaj ljude koji stoje iza Maximusa. Naš tim živi za fitnes, posvećen je tvojim ciljevima i uvijek je
        spreman pomoći.
      </UvodStranice>
      <Ljudi />
      <PridruziSeTimu />
    </>
  );
}
