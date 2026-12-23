import Link from "next/link";

const stil =
  "rez inline-flex cursor-pointer items-center justify-center whitespace-nowrap py-3 font-bold transition-colors disabled:cursor-wait disabled:opacity-60";

const zlatno = "bg-zlatna text-black hover:bg-zlatna-svijetla focus-visible:bg-white";
const tamnoStil = "bg-white/15 text-white hover:bg-white/25 focus-visible:bg-white focus-visible:text-black";

// Ako dobije href, dugme je link. Ako ne, šalje formu u kojoj se nalazi.
// "noviTab" otvara link u novom tabu. "tamno" je sporedno dugme. "malo" sužava dugme na mobitelu (koristi ga zaglavlje). "ceka" ga isključi dok server radi.
type Props = { href?: string; malo?: boolean; tamno?: boolean; ceka?: boolean; noviTab?: boolean; children: React.ReactNode };

export default function Dugme({ href, malo, tamno, ceka, noviTab, children }: Props) {
  const klase = `${stil} ${tamno ? tamnoStil : zlatno} ${malo ? "min-h-10 px-2.5 text-sm min-[360px]:px-3 sm:min-h-12 sm:px-4 sm:text-base md:px-7" : "min-h-12 px-7"}`;

  if (href) {
    return (
      <Link href={href} className={klase} {...(noviTab && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </Link>
    );
  }
  return (
    <button type="submit" disabled={ceka} className={klase}>
      {children}
    </button>
  );
}
