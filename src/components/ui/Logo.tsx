import { useId } from "react";

// Slova natpisa MAXIMUS nacrtana kao oblici: [pomak udesno, putanja].
const M = "M0 40V0H12L22 16L32 0H44V40H33V18L22 34L11 18V40Z";
const slova: [number, string][] = [
  [0, M],
  [48, "M0 40L15 0H29L44 40H32L29.5 32H14.5L12 40ZM18 23H26L22 11Z"],
  [96, "M0 0H13L22 12L31 0H44L29 20L44 40H31L22 28L13 40H0L15 20Z"],
  [145, "M0 0H11V40H0Z"],
  [161, M],
  [210, "M0 0H11V27L14 30H26L29 27V0H40V32L32 40H8L0 32Z"],
  [255, "M8 0H40V10H13L11 12V13L13 15H32L40 22V32L32 40H0V30H27L29 28V27L27 25H8L0 18V8Z"],
];

// Ogrebotine koje slovima daju grub, istrošen izgled.
const ogrebotine =
  "M-4 33L60 25L61 26.5L-4 35ZM70 8L128 14L128 15L70 10ZM104 36L150 27L151 29L104 37ZM140 11L212 4L212 5.5L140 13ZM186 30L240 35L240 36.5L186 32ZM228 17L299 9L299 11L228 18.5ZM20 6L25 4L24 9ZM80 27L85 25L84 30ZM172 20L176 17L177 22ZM268 33L275 31L272 35ZM217 8L220 13L216 12Z";

const tegovi = (
  <>
    <path d="M64 27H118V35H64Z" />
    <path d="M103 9H112V53H103Z" />
    <path d="M90 14H99V48H90Z" />
    <path d="M79 20H86V42H79Z" />
  </>
);

export default function Logo({ className = "" }: { className?: string }) {
  // Svaki logo na stranici treba svoj id za masku.
  const maska = `m${useId().replace(/\W/g, "")}`;

  return (
    <svg viewBox="0 0 295 112" role="img" aria-label="Maximus" className={`text-zlatna ${className}`}>
      <defs>
        <mask id={maska} maskUnits="userSpaceOnUse" x="-5" y="-5" width="310" height="55">
          <path d="M-5 -5H305V50H-5Z" fill="white" />
          <path d={ogrebotine} fill="black" />
        </mask>
      </defs>
      <g fill="currentColor">
        {tegovi}
        <g transform="translate(295 0) scale(-1 1)">{tegovi}</g>
        <path
          d="M147.5 2L174 16.5V45.5L147.5 60L121 45.5V16.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path d={M} transform="translate(130.5 15.5) scale(0.773)" />
        <g transform="translate(0 70)" mask={`url(#${maska})`}>
          {slova.map(([x, putanja]) => (
            <path key={x} d={putanja} transform={`translate(${x} 0)`} fillRule="evenodd" />
          ))}
        </g>
      </g>
    </svg>
  );
}
