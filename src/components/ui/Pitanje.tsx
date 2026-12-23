import Link from "next/link";
import Dugme from "@/components/ui/Dugme";
import Forma from "@/components/ui/Forma";
import Polje from "@/components/ui/Polje";
import { posaljiPitanje } from "@/lib/poruke";

// Sekcija "Imaš pitanje?" s formom. Stoji na početnoj i na /kontakt.
// "svijetla" daje bež pozadinu i tamni tekst (klasa .svijetla u globals.css).
export default function Pitanje({ id, svijetla }: { id: string; svijetla?: boolean }) {
  return (
    <section id={id} className={svijetla ? "svijetla bg-bez text-crna" : undefined}>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div>
          <h2 className="naslov text-5xl md:text-7xl">Imaš pitanje?</h2>
          <p className="mt-5 max-w-md text-lg text-siva svijetlo:text-tekst-svijetli">
            Možda smo već odgovorili. Pogledaj{" "}
            <Link
              href="/cesta-pitanja"
              className="text-zlatna underline underline-offset-4 hover:text-zlatna-svijetla svijetlo:text-zlatna-tamna svijetlo:hover:text-crna"
            >
              česta pitanja
            </Link>{" "}
            ili nam pošalji poruku.
          </p>
        </div>
        <Forma akcija={posaljiPitanje} className="space-y-5">
          <Polje naziv="Ime" ime="ime" autoComplete="name" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Polje naziv="Email" ime="email" tip="email" autoComplete="email" />
            <Polje naziv="Telefon" ime="telefon" tip="tel" autoComplete="tel" obavezno={false} />
          </div>
          <Polje naziv="Poruka" ime="poruka" viseRedova />
          <Dugme>Pošalji poruku</Dugme>
        </Forma>
      </div>
    </section>
  );
}
