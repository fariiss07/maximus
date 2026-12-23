import type { Metadata } from "next";
import PridruziSe from "@/components/o-teretani/PridruziSe";
import Sadrzaji from "@/components/o-teretani/Sadrzaji";
import UvodStranice from "@/components/ui/UvodStranice";
import slika from "@/slike/teretana-trake.jpg";

export const metadata: Metadata = {
  title: "O teretani",
  description: "Šta te čeka u teretani Maximus u Sarajevu: sprave, slobodni tegovi, kardio, grupni treninzi i ženska zona.",
  alternates: { canonical: "/o-teretani" },
};

export default function OTeretani() {
  return (
    <>
      <UvodStranice slika={slika} naslov="Istraži našu teretanu" dugme="Istraži" cilj="sadrzaji">
        Maximus je teretana u Sarajevu, kod Zetre. Pogledaj šta te čeka, od sprava i slobodnih tegova do
        grupnih treninga i mjesta za predah.
      </UvodStranice>
      <Sadrzaji />
      <PridruziSe />
    </>
  );
}
