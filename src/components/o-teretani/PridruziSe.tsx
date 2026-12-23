import Image from "next/image";
import Dugme from "@/components/ui/Dugme";
import slika from "@/slike/sipka-s-tegovima.jpg";

export default function PridruziSe() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={slika} alt="" fill placeholder="blur" sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-crna/65" />

      <div className="mx-auto max-w-3xl px-5 py-24 text-center md:px-8 lg:py-40">
        <h2 className="naslov text-5xl md:text-7xl">Pridruži nam se danas</h2>
        <p className="mx-auto mb-9 mt-5 max-w-xl text-lg md:text-xl">
          Prvi korak je doći. Izaberi mjesečnu članarinu ili pojedinačne treninge i počni u svom ritmu, bez
          dugoročne obaveze.
        </p>
        <Dugme href="/clanarine">Pogledaj sve planove</Dugme>
      </div>
    </section>
  );
}
