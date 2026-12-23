"use client"; // treba klik i adresu stranice, pa se izvršava u pregledniku

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
  onKlik?: () => void; // npr. zatvaranje menija
};

// Link na početnu. Ako smo već na početnoj, obični link ne radi ništa,
// pa ovdje sami glatko skrolamo do vrha. S druge stranice vodi na "/" kao i obično.
export default function PocetnaLink({ className, children, onKlik, ...ostalo }: Props) {
  const adresa = usePathname();

  function naKlik(dogadjaj: React.MouseEvent) {
    onKlik?.();
    if (adresa !== "/") return; // druga stranica: pusti običan link
    dogadjaj.preventDefault();
    history.replaceState(null, "", "/"); // ukloni eventualni #dio iz adrese
    // Pričekaj okvir da se meni zatvori i vrati skrolanje stranice.
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  return (
    <Link href="/" onClick={naKlik} className={className} {...ostalo}>
      {children}
    </Link>
  );
}
