// npm run proizvodi   upiše proizvode u bazu. Ponovno pokretanje ih osvježi, bez duplikata.
import { getTableColumns, sql } from "drizzle-orm";
import type { Kategorija, Oblik } from "../src/data/proizvodi.ts";
import { bazen, db } from "../src/db/index.ts";
import { proizvod } from "../src/db/shema.ts";

// naziv, količina, cijena u feninzima, oblik slike, ocjena u desetinama, broj ocjena, opis, (fotografija)
type Red = [string, string, number, Oblik, number, number, string, slika?: string];

// Ocjene i broj ocjena su izmišljeni demo podaci.
const ponuda: Record<Kategorija, Red[]> = {
  snaga: [
    ["Kreatin monohidrat", "300 g", 5500, "tegla", 49, 64, "Kreatin u prahu bez dodanog okusa, lako se miješa s vodom ili sokom."],
    ["Whey protein", "1 kg", 8900, "kesica", 47, 82, "Protein sirutke u prahu za šejk prije ili poslije treninga."],
    ["Pre-workout", "300 g", 4900, "tegla", 44, 37, "Napitak u prahu s kofeinom, za uzimanje prije treninga."],
    ["BCAA 2:1:1", "400 g", 4500, "tegla", 43, 29, "Aminokiseline leucin, izoleucin i valin u omjeru 2:1:1."],
    ["Glutamin", "300 g", 3900, "tegla", 45, 21, "L-glutamin u prahu bez dodanog okusa."],
    ["L-karnitin", "500 ml", 3200, "boca", 42, 26, "Tečni L-karnitin s voćnim okusom."],
  ],
  zdravlje: [
    ["Vitamin C", "100 tableta", 1800, "bocica", 48, 53, "Vitamin C u tabletama za svakodnevnu upotrebu."],
    ["Vitamin D3", "60 kapsula", 2000, "bocica", 46, 41, "Vitamin D3 u mekim kapsulama."],
    ["Omega-3", "90 kapsula", 2700, "bocica", 47, 45, "Kapsule ribljeg ulja s EPA i DHA masnim kiselinama."],
    ["Magnezij", "60 tableta", 2200, "bocica", 45, 34, "Magnezij u tabletama kao dodatak ishrani."],
    ["ZMA", "90 kapsula", 2900, "bocica", 43, 18, "Kombinacija cinka, magnezija i vitamina B6."],
    ["Multivitamin", "60 tableta", 2500, "bocica", 44, 31, "Više vitamina i minerala u jednoj tableti."],
    ["Elektroliti u prahu", "300 g", 2600, "tegla", 46, 23, "Mješavina elektrolita s okusom limuna, za pripremu napitka."],
    ["Kolagen", "300 g", 4500, "kesica", 42, 16, "Hidrolizirani kolagen u prahu za miješanje s napicima."],
  ],
  hrana: [
    ["Proteinska pločica", "60 g", 450, "kesica", 46, 97, "Čokoladna pločica s proteinima, zgodna za torbu."],
    ["Smjesa za proteinske palačinke", "500 g", 2400, "kesica", 45, 27, "Gotova smjesa, dodaš vodu ili mlijeko i ispečeš."],
    ["Kikiriki puter", "500 g", 1200, "tegla", 49, 58, "Kremasti namaz od prženog kikirikija."],
    ["Rižini krekeri", "100 g", 350, "kesica", 43, 19, "Hrskavi krekeri od riže za brzu užinu."],
  ],
  oprema: [
    ["Šejker", "700 ml", 1200, "sejker", 48, 73, "Šejker s mrežicom i poklopcem koji se čvrsto zatvara."],
    ["Rukavice za trening", "1 par", 1800, "rukavice", 44, 36, "Rukavice s ojačanim dlanom i čičkom oko zgloba."],
  ],
};

const redovi = Object.entries(ponuda).flatMap(([kategorija, lista]) =>
  lista.map(([naziv, kolicina, cijena, oblik, ocjena, brojOcjena, opis, slika]) => ({
    naziv,
    kategorija: kategorija as Kategorija,
    kolicina,
    cijena,
    oblik,
    ocjena,
    brojOcjena,
    opis,
    slika: slika ?? null, // prava fotografija, vidi docs/baza.md
  })),
);

try {
  if (!process.env.DATABASE_URL) throw new Error("U .env.local nedostaje DATABASE_URL.");
  // Isti naziv: osvježi postojeći red svim poljima iz skripte.
  const polja = Object.entries(getTableColumns(proizvod)).filter(([kljuc]) => kljuc !== "id" && kljuc !== "naziv");
  const set = Object.fromEntries(polja.map(([kljuc, k]) => [kljuc, sql.raw(`excluded."${k.name}"`)]));
  await db.insert(proizvod).values(redovi).onConflictDoUpdate({ target: proizvod.naziv, set });
  console.log(`Upisano proizvoda: ${redovi.length}. Ukupno u bazi: ${await db.$count(proizvod)}.`);
} catch (greska) {
  const { message, cause } = greska as Error;
  console.error(cause instanceof Error ? cause.message : message);
  process.exitCode = 1;
} finally {
  await bazen.end();
}
