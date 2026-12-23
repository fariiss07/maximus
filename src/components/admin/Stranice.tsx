import Link from "next/link";
import { malo } from "./stilovi";

// Prethodna i sljedeća stranica. "parametri" su pretraga i filteri koji moraju ostati u adresi.
type Props = { putanja: string; broj: number; imaJos: boolean; parametri?: Record<string, string | undefined> };

export default function Stranice({ putanja, broj, imaJos, parametri = {} }: Props) {
  if (broj === 1 && !imaJos) return null;
  const adresa = (stranica: number) => {
    const upit = new URLSearchParams();
    for (const [kljuc, vrijednost] of Object.entries(parametri)) if (vrijednost) upit.set(kljuc, vrijednost);
    upit.set("stranica", String(stranica));
    return `${putanja}?${upit}`;
  };
  return (
    <div className="mt-6 flex items-center gap-4">
      {broj > 1 && (
        <Link href={adresa(broj - 1)} className={malo}>
          Prethodna
        </Link>
      )}
      <span className="text-sm text-siva">Stranica {broj}</span>
      {imaJos && (
        <Link href={adresa(broj + 1)} className={malo}>
          Sljedeća
        </Link>
      )}
    </div>
  );
}
