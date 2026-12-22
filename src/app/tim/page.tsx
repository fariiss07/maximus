import type { Metadata } from "next";
import Uskoro from "@/components/ui/Uskoro";

export const metadata: Metadata = { title: "Upoznaj tim" };

export default function Tim() {
  return <Uskoro naslov="Upoznaj tim" opis="Stranica o našim trenerima je u izradi." />;
}
