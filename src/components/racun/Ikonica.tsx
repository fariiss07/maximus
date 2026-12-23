import type { Ikonica as Vrsta } from "@/data/teretana";

// Vlastite ikonice članova: glava, ramena i kosa (kratka ili duga).
export default function Ikonica({ vrsta, className }: { vrsta: Vrsta; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <circle cx="24" cy="24" r="23" className="fill-ugalj stroke-zlatna stroke-2" />
      {vrsta === "zenska" && <path d="M13 31V19a11 11 0 0 1 22 0v12z" className="fill-zlatna" />}
      <path d="M9.5 41.5C10.5 34 16 31 24 31s13.500 3 14.500 10.500A23 23 0 0 1 9.500 41.500z" className="fill-white" />
      <path d="M21 26h6v6a3 3 0 0 1-6 0z" className="fill-siva" />
      <circle cx="24" cy="20.500" r="7.500" className="fill-white" />
      {vrsta === "zenska" ? (
        <path d="M16 21c0-7 3-10.500 8-10.500S32 14 32 21c-2-1-3-3-3.500-5-3 2.500-8 4-12.500 5z" className="fill-zlatna" />
      ) : (
        <path d="M16 20c-1-6.500 2.500-10 8-10s9 3.500 8 10c-1.500-1-2-2.500-2-4H18c0 1.500-.5 3-2 4z" className="fill-zlatna" />
      )}
    </svg>
  );
}
