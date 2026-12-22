import type { Metadata } from "next";
import Uskoro from "@/components/ui/Uskoro";

export const metadata: Metadata = { title: "Česta pitanja" };

export default function CestaPitanja() {
  return <Uskoro naslov="Česta pitanja" opis="Odgovori na česta pitanja su u izradi. Do tada nas slobodno nazovi." />;
}
