import type { Metadata } from "next";
import Dugme from "@/components/ui/Dugme";

export const metadata: Metadata = { title: "Stranica ne postoji", description: "Ova adresa ne postoji na stranici Maximus." };

export default function NePostoji() {
  return (
    <section className="mx-auto flex min-h-[85svh] max-w-xl flex-col items-center justify-center gap-6 px-5 pt-20 text-center">
      <h1 className="naslov text-5xl md:text-7xl">Stranica ne postoji</h1>
      <p className="text-siva">Adresa je pogrešna ili stranica više nije tu.</p>
      <Dugme href="/">Na početnu</Dugme>
    </section>
  );
}
