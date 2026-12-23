import type { Metadata } from "next";
import Pitanja from "@/components/cesta-pitanja/Pitanja";
import UvodStranice from "@/components/ui/UvodStranice";
import slika from "@/slike/kardio-zona.jpg";

export const metadata: Metadata = {
  title: "Česta pitanja",
  description: "Odgovori o članarinama, aktivacijskom kodu, cijenama i radnom vremenu teretane Maximus.",
  alternates: { canonical: "/cesta-pitanja" },
};

export default function CestaPitanja() {
  return (
    <>
      <UvodStranice slika={slika} naslov="Česta pitanja" dugme="Pogledaj pitanja" cilj="pitanja">
        Na jednom mjestu su odgovori o članarinama, kodovima, radnom vremenu i prvom treningu.
      </UvodStranice>
      <Pitanja />
    </>
  );
}
