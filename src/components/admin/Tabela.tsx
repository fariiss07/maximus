// Na računaru obična tabela. Na mobitelu je svaki red kartica, a naziv kolone stoji uz vrijednost.
type Props = { kolone: string[]; redovi: { kljuc: React.Key; celije: React.ReactNode[] }[]; prazno: string };

export default function Tabela({ kolone, redovi, prazno }: Props) {
  if (redovi.length === 0) return <p className="text-siva">{prazno}</p>;
  return (
    <table className="block w-full text-left text-sm lg:table">
      <thead className="sr-only lg:not-sr-only lg:table-header-group">
        <tr className="border-b border-linija text-siva">
          {kolone.map((kolona) => (
            <th key={kolona} scope="col" className="px-3 py-3 font-semibold">
              {kolona}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block space-y-3 lg:table-row-group">
        {redovi.map((red) => (
          <tr key={red.kljuc} className="block bg-ugalj p-4 lg:table-row lg:border-b lg:border-linija lg:p-0">
            {red.celije.map((celija, i) => (
              <td key={kolone[i]} className="flex items-center justify-between gap-4 py-1.5 lg:table-cell lg:px-3 lg:py-3">
                <span aria-hidden className="shrink-0 text-siva lg:hidden">
                  {kolone[i]}
                </span>
                <div className="min-w-0 text-right wrap-anywhere lg:text-left">{celija}</div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
