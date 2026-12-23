"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Dugme from "@/components/ui/Dugme";
import Polje, { Greska } from "@/components/ui/Polje";
import { authKlijent } from "@/lib/auth-klijent";

const poruke: Record<number, string> = {
  400: "Pogrešan email ili lozinka.",
  401: "Pogrešan email ili lozinka.",
  429: "Previše pokušaja. Sačekaj minutu pa pokušaj ponovo.",
};

export default function PrijavaForma() {
  const [greska, setGreska] = useState("");
  const [ceka, setCeka] = useState(false);
  const router = useRouter();

  async function prijaviSe(dogadjaj: React.FormEvent<HTMLFormElement>) {
    dogadjaj.preventDefault();
    const podaci = new FormData(dogadjaj.currentTarget);
    const email = String(podaci.get("email")).trim();
    const password = String(podaci.get("lozinka"));
    if (!email || !password) return setGreska("Upiši email i lozinku.");

    setGreska("");
    setCeka(true);
    const { error } = await authKlijent.signIn.email({ email, password });
    if (error) {
      setGreska(poruke[error.status] ?? "Nešto nije u redu na našoj strani. Pokušaj ponovo malo kasnije.");
      return setCeka(false);
    }
    router.push("/profil");
    router.refresh(); // server ponovo iscrta zaglavlje, sad s imenom
  }

  return (
    <form method="post" noValidate onSubmit={prijaviSe} className="space-y-6">
      <Polje naziv="Email" ime="email" tip="email" autoComplete="email" />
      <Polje naziv="Lozinka" ime="lozinka" tip="password" autoComplete="current-password" />
      <div role="alert">
        <Greska>{greska}</Greska>
      </div>
      <Dugme ceka={ceka}>{ceka ? "Prijavljivanje..." : "Prijavi se"}</Dugme>
    </form>
  );
}
