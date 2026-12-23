import Dugme from "@/components/ui/Dugme";
import { kontakt } from "@/data/teretana";

// Uz "bb" Google ne stavlja oznaku na mapu, zato ga izostavljamo iz upita.
const adresa = encodeURIComponent(kontakt.adresa.replace(" bb", ""));
const put = `https://www.google.com/maps/dir/?api=1&destination=${adresa}`;
const mapa = `https://www.google.com/maps?q=${adresa}&hl=bs&z=16&output=embed`; // ne treba API ključ

const linkStil = "wrap-anywhere text-xl font-bold hover:text-zlatna";

export default function Podaci() {
  return (
    <section id="podaci" className="bg-ugalj">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div>
          <h2 className="naslov text-5xl md:text-7xl">Kontakt</h2>
          <address className="mb-9 mt-8 not-italic">
            <dl className="space-y-6">
              <div>
                <dt className="text-sm text-siva">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${kontakt.email}`} className={linkStil}>
                    {kontakt.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-siva">Telefon</dt>
                <dd className="mt-1">
                  <a href={kontakt.telefonLink} className={linkStil}>
                    {kontakt.telefon}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-siva">Adresa</dt>
                <dd className="mt-1 text-xl font-bold">
                  {kontakt.adresa}
                  <span className="block text-base font-normal text-siva">{kontakt.adresaOpis}</span>
                </dd>
              </div>
            </dl>
          </address>
          <Dugme href={put} noviTab>
            Prikaži put
          </Dugme>
        </div>
        <iframe
          src={mapa}
          title={`Mapa: ${kontakt.adresa}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rez h-80 w-full border-0 bg-crna sm:h-96 lg:h-full lg:min-h-[28rem]"
        />
      </div>
    </section>
  );
}
