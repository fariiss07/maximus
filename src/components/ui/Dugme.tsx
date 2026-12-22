import Link from "next/link";

const stil =
  "rez inline-flex min-h-12 cursor-pointer items-center justify-center whitespace-nowrap bg-zlatna py-3 font-bold text-black transition-colors hover:bg-zlatna-svijetla focus-visible:bg-white";

// Ako dobije href, dugme je link. Ako ne, šalje formu u kojoj se nalazi.
// "malo" sužava dugme na mobitelu (koristi ga zaglavlje).
type Props = { href?: string; malo?: boolean; children: React.ReactNode };

export default function Dugme({ href, malo, children }: Props) {
  const klase = `${stil} ${malo ? "px-4 md:px-7" : "px-7"}`;

  if (href) {
    return (
      <Link href={href} className={klase}>
        {children}
      </Link>
    );
  }
  return (
    <button type="submit" className={klase}>
      {children}
    </button>
  );
}
