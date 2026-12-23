import Link from "next/link";
import { karticaStil } from "@/components/admin/stilovi";
import { dajPregled } from "@/lib/admin-podaci";

export default async function Pregled() {
  const podaci = await dajPregled();
  const kartice = [
    { naziv: "Aktivni članovi", broj: podaci.aktivni, href: "/admin/clanovi?status=aktivna" },
    { naziv: "Ističe u narednih 7 dana", broj: podaci.isticu, href: "/admin/clanovi?status=aktivna" },
    { naziv: "Neiskorišteni kodovi", broj: podaci.kodovi, href: "/admin/kodovi?status=slobodan" },
    { naziv: "Nepročitane poruke", broj: podaci.poruke, href: "/admin/poruke" },
  ];

  return (
    <>
      <h1 className="naslov mb-6 text-4xl md:text-6xl">Pregled</h1>
      <ul className="grid gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4">
        {kartice.map(({ naziv, broj, href }) => (
          <li key={naziv}>
            <Link href={href} className={`${karticaStil} block h-full hover:text-zlatna`}>
              <span className="naslov block text-5xl">{broj}</span>
              <span className="text-sm text-siva">{naziv}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
