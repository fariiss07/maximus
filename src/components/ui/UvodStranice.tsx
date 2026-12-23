import Image, { type StaticImageData } from "next/image";
import Dugme from "./Dugme";

// Zajednički uvod stranica: zatamnjena slika preko cijelog ekrana, naslov, tekst i dugme.
// "cilj" je id sekcije na koju dugme skrola (glatko skrolanje je uključeno u globals.css).
type Props = {
  slika: StaticImageData;
  naslov: string;
  dugme: string;
  cilj: string;
  drugo?: { naziv: string; href: string }; // drugo, manje istaknuto dugme
  citavaNaTelefonu?: boolean; // na telefonu je slika cijela iznad teksta, umjesto izrezane iza njega
  children: React.ReactNode;
};

export default function UvodStranice({ slika, naslov, dugme, cilj, drugo, citavaNaTelefonu, children }: Props) {
  return (
    <section
      className={`relative isolate flex items-center justify-center overflow-hidden ${
        citavaNaTelefonu ? "flex-col pt-20 md:min-h-svh md:flex-row md:justify-center md:pt-0" : "min-h-svh"
      }`}
    >
      {/* Slika je samo ukras, zato je alt prazan. "preload" je učitava odmah. */}
      <div className={citavaNaTelefonu ? "relative aspect-[3/2] w-full md:absolute md:inset-0 md:-z-10 md:aspect-auto" : "absolute inset-0 -z-10"}>
        <Image src={slika} alt="" fill preload placeholder="blur" sizes="100vw" className="object-cover" />
        <div className={`absolute inset-0 bg-crna/70 ${citavaNaTelefonu ? "hidden md:block" : ""}`} />
      </div>

      <div className={`mx-auto max-w-4xl px-5 text-center md:px-8 ${citavaNaTelefonu ? "pb-8 pt-6 md:pb-16 md:pt-28" : "pb-16 pt-28"}`}>
        <h1 className="naslov text-[clamp(3rem,10vw,7rem)]">{naslov}</h1>
        <p className="mx-auto mb-9 mt-5 max-w-2xl text-lg md:text-xl">{children}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Dugme href={`#${cilj}`}>{dugme}</Dugme>
          {drugo && (
            <Dugme href={drugo.href} tamno>
              {drugo.naziv}
            </Dugme>
          )}
        </div>
      </div>
    </section>
  );
}
