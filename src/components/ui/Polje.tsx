type Props = {
  naziv: string;
  ime: string;
  tip?: "text" | "email" | "tel";
  autoComplete?: string;
  viseRedova?: boolean; // true = veliko polje za poruku
  obavezno?: boolean;
};

// Jedno polje forme zajedno s natpisom iznad njega.
export default function Polje({ naziv, ime, tip = "text", autoComplete, viseRedova, obavezno = true }: Props) {
  const stil =
    "mt-2 block w-full border border-[#6f695d] bg-crna px-4 py-3 text-base text-white focus:border-zlatna";

  return (
    <label className="block text-sm font-semibold">
      {naziv}
      {!obavezno && <span className="font-normal text-siva"> (nije obavezno)</span>}
      {viseRedova ? (
        <textarea name={ime} rows={5} required={obavezno} className={stil} />
      ) : (
        <input name={ime} type={tip} autoComplete={autoComplete} required={obavezno} className={stil} />
      )}
    </label>
  );
}
