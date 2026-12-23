type Props = {
  naziv: string;
  ime: string;
  tip?: "text" | "email" | "tel" | "password";
  autoComplete?: string;
  viseRedova?: boolean; // true = veliko polje za poruku
  obavezno?: boolean;
  vrijednost?: string; // početni sadržaj polja
  primjer?: string; // sivi tekst dok je polje prazno
  greska?: string;
};

// Jedno polje forme zajedno s natpisom iznad njega i greškom ispod.
export default function Polje(props: Props) {
  const { naziv, ime, tip = "text", autoComplete, viseRedova, obavezno = true, vrijednost, primjer, greska } = props;
  const zajednicko = {
    name: ime,
    required: obavezno,
    defaultValue: vrijednost,
    placeholder: primjer,
    "aria-invalid": greska ? true : undefined,
    "aria-describedby": greska ? `greska-${ime}` : undefined,
    className: `mt-2 block w-full border bg-crna px-4 py-3 text-base text-white placeholder:text-siva/60 focus:border-zlatna svijetlo:bg-white svijetlo:text-crna svijetlo:focus:border-crna ${
      greska ? "border-greska svijetlo:border-greska-tamna" : "border-[#6f695d]"
    }`,
  };

  return (
    <div>
      <label className="block text-sm font-semibold">
        {naziv}
        {!obavezno && <span className="font-normal text-siva svijetlo:text-tekst-svijetli"> (nije obavezno)</span>}
        {viseRedova ? (
          <textarea rows={5} {...zajednicko} />
        ) : (
          <input type={tip} autoComplete={autoComplete} {...zajednicko} />
        )}
      </label>
      <Greska id={`greska-${ime}`}>{greska}</Greska>
    </div>
  );
}

export function Greska({ id, children }: { id?: string; children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 text-sm text-greska svijetlo:text-greska-tamna">
      {children}
    </p>
  );
}
