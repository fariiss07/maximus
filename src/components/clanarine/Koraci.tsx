import Dugme from "@/components/ui/Dugme";

const koraci = [
  { naslov: "Posjeti našu recepciju", opis: "Dođi u radnom vremenu, tim će ti pokazati teretanu." },
  { naslov: "Izaberi paket članarine", opis: "Obična, Premium ili 8 treninga." },
  { naslov: "Izvrši uplatu", opis: "Plaćaš na recepciji." },
  { naslov: "Dobit ćeš jedinstveni aktivacijski kod", opis: "Njime otvaraš svoj online profil." },
];

export default function Koraci() {
  return (
    <section id="kako-postati-clan" className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-32">
      <h2 className="naslov max-w-4xl text-4xl !leading-[1.4] md:text-6xl">
        Želiš postati član <span className="text-zlatna">naše teretane?</span>
      </h2>
      <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {koraci.map(({ naslov, opis }, i) => (
          <li key={naslov} className="border-t-4 border-zlatna pt-5">
            <span aria-hidden className="naslov text-6xl text-zlatna">
              {i + 1}
            </span>
            <h3 className="mt-3 text-xl font-bold">{naslov}</h3>
            <p className="mt-2 text-siva">{opis}</p>
          </li>
        ))}
      </ol>
      <div className="mt-16 flex flex-col items-start gap-6 border-t border-linija pt-10 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl text-lg font-semibold">Imaš aktivnu članarinu i dobio si kod na recepciji?</p>
        <Dugme href="#aktivacija">Aktiviraj svoj račun</Dugme>
      </div>
    </section>
  );
}
