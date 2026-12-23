import type { Metadata } from "next";
import Uvod from "@/components/pocetna/Uvod";
import TrenirajSNama from "@/components/pocetna/TrenirajSNama";
import UclaniSe from "@/components/pocetna/UclaniSe";
import Pitanje from "@/components/ui/Pitanje";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Pocetna() {
  return (
    <>
      <Uvod />
      <TrenirajSNama />
      <UclaniSe />
      <Pitanje id="kontakt" />
    </>
  );
}
