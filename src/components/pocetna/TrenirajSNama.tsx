import Image from "next/image";
import Dugme from "@/components/ui/Dugme";
import slika from "@/slike/kardio-zona.jpg";

export default function TrenirajSNama() {
  return (
    <section
      id="o-teretani"
      className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32"
    >
      <div>
        <h2 className="naslov text-5xl md:text-7xl">
          Dođi, treniraj <span className="text-zlatna">s nama</span>
        </h2>
        <div className="mb-9 mt-6 max-w-xl space-y-4 text-lg text-siva">
          <p>
            Maximus je moderna teretana u Sarajevu, kod Zetre. Ovdje te čekaju tegovi, sprave i kardio zona, sve
            na jednom mjestu.
          </p>
          <p>
            Bilo da prvi put ulaziš u teretanu ili treniraš godinama, kod nas ima mjesta za tebe.
            Ljudi ovdje jedni drugima čuvaju seriju i dijele savjete.
          </p>
        </div>
        <Dugme href="/#clanarine">Pogledaj naš plan</Dugme>
      </div>
      <Image
        src={slika}
        alt="Red kardio sprava i traka za trčanje u teretani"
        placeholder="blur"
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="rez aspect-[4/5] w-full object-cover object-bottom brightness-75 sm:aspect-[4/3] lg:aspect-[4/5]"
      />
    </section>
  );
}
