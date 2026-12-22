import type { Metadata } from "next";
import Uskoro from "@/components/ui/Uskoro";

export const metadata: Metadata = { title: "Proizvodi" };

export default function Proizvodi() {
  return <Uskoro naslov="Proizvodi" opis="Naša ponuda proizvoda je u izradi." />;
}
