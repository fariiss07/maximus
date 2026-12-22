import Dugme from "./Dugme";

// Privremena stranica za dijelove koji još nisu napravljeni.
export default function Uskoro({ naslov, opis }: { naslov: string; opis: string }) {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-7xl flex-col items-start justify-center px-5 pb-20 pt-32 md:px-8">
      <h1 className="naslov text-5xl md:text-7xl">{naslov}</h1>
      <p className="mb-8 mt-4 max-w-xl text-lg text-siva">{opis}</p>
      <Dugme href="/">Nazad na početnu</Dugme>
    </section>
  );
}
