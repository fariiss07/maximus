"use client";

import { useState } from "react";

// Faza 1: forma ne šalje ništa, samo to jasno kaže posjetiocu.
// U fazi 3 se ovdje dodaje pravo slanje.
export default function Forma({ children, className }: { children: React.ReactNode; className?: string }) {
  const [poslano, setPoslano] = useState(false);

  return (
    <form
      className={className}
      onSubmit={(dogadjaj) => {
        dogadjaj.preventDefault(); // spriječi ponovno učitavanje stranice
        setPoslano(true);
      }}
    >
      {children}
      <p role="status" className="text-sm text-zlatna-svijetla empty:hidden svijetlo:font-semibold svijetlo:text-zlatna-tamna">
        {poslano && "Slanje još nije uključeno, pa podaci nisu poslani."}
      </p>
    </form>
  );
}
