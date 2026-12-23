import Uvod from "@/components/pocetna/Uvod";
import TrenirajSNama from "@/components/pocetna/TrenirajSNama";
import UclaniSe from "@/components/pocetna/UclaniSe";
import Pitanje from "@/components/ui/Pitanje";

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
