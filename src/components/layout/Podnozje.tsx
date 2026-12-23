import Link from "next/link";
import Dugme from "@/components/ui/Dugme";
import Forma from "@/components/ui/Forma";
import Logo from "@/components/ui/Logo";
import Polje from "@/components/ui/Polje";
import PocetnaLink from "@/components/ui/PocetnaLink";
import { kontakt, meni, radnoVrijeme } from "@/data/teretana";
import { prijaviNaNovosti } from "@/lib/poruke";

const linkStil = "inline-block py-1 hover:text-zlatna";

export default function Podnozje() {
  return (
    <footer className="border-t border-linija">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 md:px-8 lg:grid-cols-[1fr_auto_1.2fr_1fr_1.4fr]">
        <Logo className="w-40 self-start" />

        <nav aria-label="Brzi linkovi">
          <h2 className="naslov mb-4 text-xl">Brzi linkovi</h2>
          <ul className="text-siva">
            {meni.map((stavka) => (
              <li key={stavka.naziv}>
                {stavka.href === "/" ? (
                  <PocetnaLink className={linkStil}>{stavka.naziv}</PocetnaLink>
                ) : (
                  <Link href={stavka.href} className={linkStil}>
                    {stavka.naziv}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="naslov mb-4 text-xl">Radno vrijeme</h2>
          <dl className="max-w-xs text-siva">
            {radnoVrijeme.map((red) => (
              <div key={red.dani} className="flex justify-between gap-4 py-1">
                <dt>{red.dani}</dt>
                <dd className="whitespace-nowrap text-white">{red.sati}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="naslov mb-4 text-xl">Kontakt</h2>
          <address className="not-italic text-siva">
            <a href={kontakt.telefonLink} className="inline-block py-1 text-white hover:text-zlatna">
              {kontakt.telefon}
            </a>
            <p className="py-1">
              {kontakt.adresa}
              <br />({kontakt.adresaOpis})
            </p>
          </address>
        </div>

        <div>
          <h2 className="naslov mb-4 text-xl">Novosti</h2>
          <p className="mb-4 text-siva">Prijavi se i prvi saznaj za novosti iz teretane.</p>
          <Forma akcija={prijaviNaNovosti} className="space-y-4">
            <Polje naziv="Email" ime="email" tip="email" autoComplete="email" />
            <Dugme>Prijavi se</Dugme>
          </Forma>
        </div>
      </div>
      <p className="border-t border-linija px-5 py-6 text-center text-xs text-siva">
        Demo projekat. Teretana Maximus je izmišljena.{" "}
        <Link href="/privatnost" className="whitespace-nowrap underline underline-offset-4 hover:text-zlatna">
          Privatnost
        </Link>
      </p>
    </footer>
  );
}
