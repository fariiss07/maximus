import Image from "next/image";
import { radnoVrijeme } from "@/data/teretana";
import slika from "@/slike/trening-bucicom.jpg";

export default function RadnoVrijeme() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
      <div>
        <h2 className="naslov text-5xl md:text-7xl">Radno vrijeme</h2>
        <dl className="mt-8 text-lg md:text-xl">
          {radnoVrijeme.map((red) => (
            <div key={red.dani} className="flex justify-between gap-4 border-b border-linija py-5">
              <dt className="text-siva">{red.dani}</dt>
              <dd className="whitespace-nowrap font-bold text-zlatna">{red.sati}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Image
        src={slika}
        alt="Muškarac vježba s bučicom u teretani"
        placeholder="blur"
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="rez aspect-[4/5] w-full object-cover"
      />
    </section>
  );
}
