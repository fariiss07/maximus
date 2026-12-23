"use client"; // prikazuje greške bez ponovnog učitavanja stranice

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import Ikonica from "@/components/racun/Ikonica";
import Dugme from "@/components/ui/Dugme";
import Polje, { Greska } from "@/components/ui/Polje";
import { ikonice } from "@/data/teretana";
import { aktivirajRacun } from "@/lib/aktivacija";

const nazivi = { muska: "Muška", zenska: "Ženska" };

// useActionState šalje formu funkciji na serveru i vraća njen odgovor (greške i unesene podatke).
export default function AktivacijaForma() {
  const [{ greske, poruka, uneseno }, posalji, ceka] = useActionState(aktivirajRacun, { greske: {} });
  const forma = useRef<HTMLFormElement>(null);

  // Nakon greške odvedi korisnika na prvo neispravno polje.
  useEffect(() => {
    forma.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-greska]")?.focus();
  }, [greske]);

  return (
    <form ref={forma} action={posalji} noValidate className="grid gap-6 sm:grid-cols-2">
      <Polje naziv="Ime i prezime" ime="ime" autoComplete="name" vrijednost={uneseno?.ime} greska={greske.ime} />
      <Polje
        naziv="Email"
        ime="email"
        tip="email"
        autoComplete="email"
        vrijednost={uneseno?.email}
        greska={greske.email}
      />
      <Polje
        naziv="Lozinka (najmanje 8 znakova)"
        ime="lozinka"
        tip="password"
        autoComplete="new-password"
        greska={greske.lozinka}
      />
      <Polje
        naziv="Ponovi lozinku"
        ime="ponovljena"
        tip="password"
        autoComplete="new-password"
        greska={greske.ponovljena}
      />

      <fieldset aria-describedby={greske.ikonica ? "greska-ikonica" : undefined}>
        <legend className="text-sm font-semibold">Ikonica</legend>
        <div className="mt-2 flex gap-4">
          {ikonice.map((vrsta) => (
            <label
              key={vrsta}
              className="flex cursor-pointer items-center gap-3 border border-[#6f695d] bg-crna px-4 py-2 has-checked:border-zlatna has-checked:bg-zlatna/15 has-focus-visible:outline-2 has-focus-visible:outline-zlatna-svijetla"
            >
              <input
                type="radio"
                name="ikonica"
                value={vrsta}
                defaultChecked={uneseno?.ikonica === vrsta}
                data-greska={greske.ikonica ? true : undefined}
                className="sr-only"
              />
              <Ikonica vrsta={vrsta} className="size-10" />
              {nazivi[vrsta]}
            </label>
          ))}
        </div>
        <Greska id="greska-ikonica">{greske.ikonica}</Greska>
      </fieldset>
      <Polje
        naziv="Aktivacijski kod"
        ime="kod"
        autoComplete="off"
        primjer="MAX-XXXX-XXXX"
        vrijednost={uneseno?.kod}
        greska={greske.kod}
      />

      <div className="sm:col-span-2">
        <div role="alert" className="mb-4 empty:hidden">
          <Greska>{poruka}</Greska>
        </div>
        <Dugme ceka={ceka}>{ceka ? "Aktiviranje..." : "Aktiviraj račun"}</Dugme>
        <p className="mt-4 text-sm text-siva">
          Kako koristimo tvoje podatke, piše na stranici{" "}
          <Link href="/privatnost" className="text-zlatna underline underline-offset-4 hover:text-white">
            Privatnost
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
