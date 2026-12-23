import Image from "next/image";
import { Suspense } from "react";
import slika from "@/slike/razgovor.jpg";
import WhatsAppDugme from "./WhatsAppDugme";

export default function PridruziSeTimu() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={slika} alt="" fill placeholder="blur" sizes="(max-width: 767px) 200vw, 100vw" className="-z-10 object-cover object-[50%_20%]" />
      <div className="absolute inset-0 -z-10 bg-crna/70" />

      <div className="mx-auto max-w-3xl px-5 py-24 text-center md:px-8 lg:py-40">
        <h2 className="naslov text-5xl md:text-7xl">Pridruži se timu</h2>
        <p className="mx-auto mb-9 mt-5 max-w-xl text-lg md:text-xl">
          Premium članovi imaju svoju WhatsApp zajednicu. Tu se dopisuju, dijele savjete o treningu i
          ishrani i motivišu jedni druge.
        </p>
        {/* Visina je rezervisana dok server provjerava članarinu, da stranica ne poskoči. */}
        <div className="flex min-h-12 justify-center">
          <Suspense>
            <WhatsAppDugme />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
