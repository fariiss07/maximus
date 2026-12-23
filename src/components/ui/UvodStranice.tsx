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
  polozaj?: string; // Tailwind klase za izrez slike, npr. da lica ostanu vidljiva na mobitelu
  children: React.ReactNode;
};

export default function UvodStranice({ slika, naslov, dugme, cilj, drugo, polozaj = "", children }: Props) {
  return (
    <section className="relative isolate flex min-h-svh items-center justify-center overflow-hidden">
      {/* Slika je samo ukras, zato je alt prazan. "preload" je učitava odmah. */}
      <Image src={slika} alt="" fill preload placeholder="blur" sizes="100vw" className={`-z-10 object-cover ${polozaj}`} />
      <div className="absolute inset-0 -z-10 bg-crna/70" />

      <div className="mx-auto max-w-4xl px-5 pb-16 pt-28 text-center md:px-8">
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
