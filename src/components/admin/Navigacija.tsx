"use client"; // treba trenutnu adresu, da označi otvorenu stranicu

import Link from "next/link";
import { usePathname } from "next/navigation";

const stranice = [
  { naziv: "Pregled", href: "/admin" },
  { naziv: "Članovi", href: "/admin/clanovi" },
  { naziv: "Kodovi", href: "/admin/kodovi" },
  { naziv: "Proizvodi", href: "/admin/proizvodi" },
  { naziv: "Poruke", href: "/admin/poruke" },
];

export default function Navigacija() {
  const putanja = usePathname();
  return (
    <nav aria-label="Admin panel" className="mb-8 flex flex-wrap gap-2">
      {stranice.map(({ naziv, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={putanja === href ? "page" : undefined}
          className={`rez flex min-h-11 items-center px-4 font-bold ${
            putanja === href ? "bg-zlatna text-black" : "bg-ugalj text-siva hover:text-white"
          }`}
        >
          {naziv}
        </Link>
      ))}
    </nav>
  );
}
