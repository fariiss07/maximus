"use client"; // treba adresu trenutne stranice

import { usePathname } from "next/navigation";
import Dugme from "@/components/ui/Dugme";

// Na stranici s članarinama dugme nije potrebno, jer već vodi na nju.
export default function UclaniSeDugme() {
  if (usePathname() === "/clanarine") return null;
  return (
    <Dugme href="/clanarine" malo>
      Učlani se
    </Dugme>
  );
}
