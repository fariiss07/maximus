import Image from "next/image";
import { tim } from "@/data/tim";

export default function Ljudi() {
  return (
    <section id="ljudi" className="mx-auto max-w-7xl border-t border-linija px-5 pb-20 pt-10 md:border-t-0 md:px-8 md:pt-20 lg:py-28">
      <h2 className="naslov text-center text-5xl md:text-7xl">Ljudi iza Maximusa</h2>
      <p className="mx-auto mt-5 max-w-xl text-center text-lg text-siva">
        Upoznaj ekipu koju ćeš sretati na treningu i na recepciji.
      </p>
      <ul className="mx-auto mt-12 grid max-w-sm gap-6 md:max-w-none md:grid-cols-3 lg:gap-8">
        {tim.map((osoba) => (
          <li key={osoba.ime} className="rez bg-ugalj">
            <Image
              src={osoba.slika}
              alt={`${osoba.ime}, ${osoba.uloga.toLowerCase()}`}
              placeholder="blur"
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, (min-width: 424px) 384px, 90vw"
              className="h-auto w-full"
            />
            <div className="p-6">
              <h3 className="naslov text-2xl lg:text-3xl">{osoba.ime}</h3>
              <p className="mt-1 font-bold text-zlatna">{osoba.uloga}</p>
              <p className="mt-3 leading-relaxed text-siva">{osoba.opis}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
