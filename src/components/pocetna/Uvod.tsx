import Dugme from "@/components/ui/Dugme";

export default function Uvod() {
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden bg-linear-to-br from-[#2b2314] via-ugalj to-crna">
      {/* Dok se video ne učita (ili ako ga nema), vidi se tamna pozadina sekcije.
          Ko je na uređaju isključio animacije, ne vidi video. */}
      <video
        src="/video/uvod.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="absolute inset-0 size-full object-cover motion-reduce:hidden"
      />
      {/* Zatamnjenje, da se tekst dobro čita */}
      <div className="absolute inset-0 bg-linear-to-t from-crna via-crna/60 to-crna/40" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pb-24">
        <h1 className="naslov text-[clamp(3.5rem,13vw,10rem)] !leading-[1.1]">
          Izgradi
          <br />
          svoju <span className="text-zlatna">snagu</span>
        </h1>
        <p className="mb-8 mt-5 max-w-xl text-lg md:text-xl">
          Ozbiljna oprema, dobra atmosfera i trening u tvom ritmu. Tvoje je samo da dođeš.
        </p>
        <Dugme href="/#clanarine">Učlani se</Dugme>
      </div>
    </section>
  );
}
