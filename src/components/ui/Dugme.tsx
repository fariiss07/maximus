import Link from "next/link";

const stil =
  "rez inline-flex cursor-pointer items-center justify-center whitespace-nowrap bg-zlatna py-3 font-bold text-black transition-colors hover:bg-zlatna-svijetla focus-visible:bg-white disabled:cursor-wait disabled:opacity-60";

// Ako dobije href, dugme je link. Ako ne, šalje formu u kojoj se nalazi.
// "malo" sužava dugme na mobitelu (koristi ga zaglavlje). "ceka" ga isključi dok server radi.
type Props = { href?: string; malo?: boolean; ceka?: boolean; children: React.ReactNode };

export default function Dugme({ href, malo, ceka, children }: Props) {
  const klase = `${stil} ${malo ? "min-h-10 px-2.5 text-sm min-[360px]:px-3 sm:min-h-12 sm:px-4 sm:text-base md:px-7" : "min-h-12 px-7"}`;

  if (href) {
    return (
      <Link href={href} className={klase}>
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
