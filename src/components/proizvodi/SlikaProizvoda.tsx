import Image from "next/image";
import type { Oblik } from "@/data/proizvodi";

// Nacrtana slika proizvoda u crno-zlatnom stilu. Ako proizvod ima "slika" (fotografiju), prikaže se ona.
type Props = { oblik: Oblik; naziv: string; slika: string | null };

const zlatna = "var(--color-zlatna)";
const tamna = "#22201c";

// Za svaki oblik: crtež i mjesto za natpis (sredina, visina sredine i širina).
const crtezi: Record<Oblik, { x: number; y: number; sirina: number; crtez: React.ReactNode }> = {
  tegla: {
    x: 100,
    y: 116,
    sirina: 92,
    crtez: (
      <>
        <rect x="56" y="30" width="88" height="24" rx="5" fill={zlatna} />
        <rect x="44" y="54" width="112" height="124" rx="16" fill={tamna} stroke={zlatna} strokeWidth="2" />
      </>
    ),
  },
  bocica: {
    x: 100,
    y: 122,
    sirina: 70,
    crtez: (
      <>
        <rect x="74" y="28" width="52" height="26" rx="4" fill={zlatna} />
        <rect x="80" y="54" width="40" height="12" fill={tamna} />
        <rect x="60" y="64" width="80" height="114" rx="14" fill={tamna} stroke={zlatna} strokeWidth="2" />
      </>
    ),
  },
  kesica: {
    x: 100,
    y: 112,
    sirina: 92,
    crtez: (
      <>
        <path d="M52 28H148L158 178H42Z" fill={tamna} stroke={zlatna} strokeWidth="2" strokeLinejoin="round" />
        <path d="M52 28H148L149 44H51Z" fill={zlatna} />
      </>
    ),
  },
  boca: {
    x: 100,
    y: 130,
    sirina: 62,
    crtez: (
      <>
        <rect x="86" y="16" width="28" height="20" rx="3" fill={zlatna} />
        <path
          d="M88 36H112V58C112 68 136 72 136 92V170Q136 182 124 182H76Q64 182 64 170V92C64 72 88 68 88 58Z"
          fill={tamna}
          stroke={zlatna}
          strokeWidth="2"
        />
      </>
    ),
  },
  sejker: {
    x: 100,
    y: 118,
    sirina: 68,
    crtez: (
      <>
        <rect x="108" y="16" width="24" height="18" rx="4" fill={zlatna} />
        <path d="M58 32H142L148 58H52Z" fill={zlatna} />
        <path d="M56 58H144L132 176Q131 182 124 182H76Q69 182 68 176Z" fill={tamna} stroke={zlatna} strokeWidth="2" />
      </>
    ),
  },
  rukavice: {
    x: 100,
    y: 116,
    sirina: 66,
    crtez: (
      <>
        {/* Lijeva rukavica je ista kao desna, samo preslikana. */}
        {[undefined, "translate(200 0) scale(-1 1)"].map((preslikaj, i) => (
          <g key={i} transform={preslikaj} fill={tamna} stroke={zlatna} strokeWidth="2" strokeLinejoin="round">
            <path d="M22 150V66Q22 58 29 58T36 66V44Q36 36 43 36T50 44V38Q50 30 57 30T64 38V48Q64 40 71 40T78 48V104L86 90Q92 82 97 88T95 102L78 136V150Z" />
            <rect x="22" y="150" width="56" height="24" rx="4" fill={zlatna} />
          </g>
        ))}
        <rect x="62" y="96" width="76" height="44" rx="6" fill={tamna} stroke={zlatna} strokeWidth="2" />
      </>
    ),
  },
};

// Dugačak naziv prelomi u redove od najviše 14 znakova.
function redovi(naziv: string) {
  const izlaz: string[] = [];
  for (const rijec of naziv.toUpperCase().split(" ")) {
    const zadnji = izlaz.at(-1);
    if (zadnji && zadnji.length + rijec.length < 14) izlaz[izlaz.length - 1] = `${zadnji} ${rijec}`;
    else izlaz.push(rijec);
  }
  return izlaz;
}

export default function SlikaProizvoda({ oblik, naziv, slika }: Props) {
  if (slika)
    return (
      <div className="relative aspect-square">
        <Image src={slika} alt={naziv} fill sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw" className="object-cover" />
      </div>
    );

  const { x, y, sirina, crtez } = crtezi[oblik];
  const linije = redovi(naziv);
  const velicina = Math.min(11, sirina / (Math.max(...linije.map((l) => l.length)) * 0.68));

  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={naziv} className="aspect-square w-full bg-crna">
      {crtez}
      <g textAnchor="middle" className="font-naslov">
        <text x={x} y={y - 8} fill={zlatna} fontSize={Math.min(15, sirina / 5)} letterSpacing="1">
          MAXIMUS
        </text>
        {linije.map((linija, i) => (
          <text key={linija} x={x} y={y + 9 + i * (velicina + 3)} fill="#fff" fontSize={velicina}>
            {linija}
          </text>
        ))}
      </g>
    </svg>
  );
}
