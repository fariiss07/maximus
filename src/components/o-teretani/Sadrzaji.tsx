// Mreža sadržaja teretane na /o-teretani.
// Ikonice su iz seta Material Design Icons (vidi docs/izvori.md), sve na mreži 24x24.
const sadrzaji = [
  {
    naziv: "Izgradi snagu",
    opis: "Ojačaj tijelo na našim spravama za snagu. Dobre su i za početnike i za iskusne dizače, a uz raznolike vježbe gradiš mišiće, popravljaš ravnotežu i postaješ jači.",
    ikonica: "M12 5C10.89 5 10 5.89 10 7S10.89 9 12 9 14 8.11 14 7 13.11 5 12 5M22 1V6H20V4H4V6H2V1H4V3H20V1H22M15 11.26V23H13V18H11V23H9V11.26C6.93 10.17 5.5 8 5.5 5.5L5.5 5H7.5L7.5 5.5C7.5 8 9.5 10 12 10S16.5 8 16.5 5.5L16.5 5H18.5L18.5 5.5C18.5 8 17.07 10.17 15 11.26Z",
  },
  {
    naziv: "Svestranost u pokretu",
    opis: "Isprobaj opremu za funkcionalni trening, za vježbe koje jačaju prirodne pokrete i stabilnost trupa. Pomaže ti da bolje vladaš tijelom i podigneš sportske sposobnosti.",
    ikonica: "M19,16V6H22V16H19M12,4C8,4 7,4 7,4C7,4 2,4 2,8V14C2,15.77 3,16.76 4.07,17.31C4.4,15.43 6.03,14 8,14H11V16H8A2,2 0 0,0 6,18C6,19.11 6.9,20 8,20H13C17,20 17,16 17,16V6C17,6 16,4 12,4Z",
  },
  {
    naziv: "Kardio koji diže puls",
    opis: "Osvježi kardio trening na našim spravama. Jačaj izdržljivost i zdravlje srca, bez obzira na to u kakvoj si trenutno formi.",
    ikonica: "M8.5,14.5L4,19L5.5,20.5L9,17H11L8.5,14.5M15,1A2,2 0 0,0 13,3A2,2 0 0,0 15,5A2,2 0 0,0 17,3A2,2 0 0,0 15,1M21,21L18,24L15,21V19.5L7.91,12.41C7.6,12.46 7.3,12.5 7,12.5V10.32C8.66,10.35 10.61,9.45 11.67,8.28L13.07,6.73C13.26,6.5 13.5,6.35 13.76,6.23C14.05,6.09 14.38,6 14.72,6H14.75C16,6 17,7 17,8.26V14C17,14.85 16.65,15.62 16.08,16.17L12.5,12.59V10.32C11.87,10.84 11.07,11.34 10.21,11.71L16.5,18H18L21,21Z",
  },
  {
    naziv: "Sloboda uz tegove",
    opis: "Od bučica do šipki: slobodni tegovi potiču složene pokrete koji grade mišiće, popravljaju koordinaciju i ubrzavaju metabolizam. Za sve nivoe iskustva.",
    ikonica: "M20.57,14.86L22,13.43L20.57,12L17,15.57L8.43,7L12,3.43L10.57,2L9.14,3.43L7.71,2L5.57,4.14L4.14,2.71L2.71,4.14L4.14,5.57L2,7.71L3.43,9.14L2,10.57L3.43,12L7,8.43L15.57,17L12,20.57L13.43,22L14.86,20.57L16.29,22L18.43,19.86L19.86,21.29L21.29,19.86L19.86,18.43L22,16.29L20.57,14.86Z",
  },
  {
    naziv: "Grupni treninzi za svaki cilj",
    opis: "Izaberi grupni trening koji ti odgovara, za sve uzraste i nivoe spreme. Instruktori ti pomažu da dođeš do cilja, a uz motivaciju i izazov dobijaš i dobro društvo.",
    ikonica: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z",
  },
  {
    naziv: "Program po tvojoj mjeri",
    opis: "Želiš smršati, dobiti mišiće ili biti u boljoj formi? Lični treneri slažu program prema tebi i vode te korak po korak.",
    ikonica: "M17,9H7V7H17M17,13H7V11H17M14,17H7V15H14M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z",
  },
  {
    naziv: "Comfort zona",
    opis: "Kutak za opuštanje prije i poslije treninga. Sjedni, sačekaj ekipu i dođi sebi bez žurbe.",
    ikonica: "M12.5 7C12.5 5.89 13.39 5 14.5 5H18C19.1 5 20 5.9 20 7V9.16C18.84 9.57 18 10.67 18 11.97V14H12.5V7M6 11.96V14H11.5V7C11.5 5.89 10.61 5 9.5 5H6C4.9 5 4 5.9 4 7V9.15C5.16 9.56 6 10.67 6 11.96M20.66 10.03C19.68 10.19 19 11.12 19 12.12V15H5V12C5 10.9 4.11 10 3 10S1 10.9 1 12V17C1 18.1 1.9 19 3 19V21H5V19H19V21H21V19C22.1 19 23 18.1 23 17V12C23 10.79 21.91 9.82 20.66 10.03Z",
  },
  {
    naziv: "Osvježenje i odmor",
    opis: "Uzmi piće i napravi predah. Nadoknadi tekućinu i vrati se treningu s novom energijom.",
    ikonica: "M18.32,8H5.67L5.23,4H18.77M12,19A3,3 0 0,1 9,16C9,14 12,10.6 12,10.6C12,10.6 15,14 15,16A3,3 0 0,1 12,19M3,2L5,20.23C5.13,21.23 5.97,22 7,22H17C18,22 18.87,21.23 19,20.23L21,2H3Z",
  },
  {
    naziv: "Ženska zona",
    opis: "Odvojen prostor samo za žene, gdje možeš trenirati opušteno i u svom ritmu.",
    ikonica: "M12,2A2,2 0 0,1 14,4A2,2 0 0,1 12,6A2,2 0 0,1 10,4A2,2 0 0,1 12,2M10.5,22V16H7.5L10.09,8.41C10.34,7.59 11.1,7 12,7C12.9,7 13.66,7.59 13.91,8.41L16.5,16H13.5V22H10.5Z",
  },
];

export default function Sadrzaji() {
  return (
    <section id="sadrzaji" className="mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <h2 className="sr-only">Šta te čeka u teretani</h2>
      {/* flex umjesto grid: nepun red (na tabletu zadnja stavka) ostaje u sredini */}
      <ul className="flex flex-wrap justify-center gap-y-16">
        {sadrzaji.map((s) => (
          <li key={s.naziv} className="w-full px-4 text-center md:w-1/2 lg:w-1/3">
            <svg viewBox="0 0 24 24" aria-hidden className="mx-auto size-20 fill-zlatna lg:size-24">
              <path d={s.ikonica} />
            </svg>
            <h3 className="naslov mt-6 text-2xl text-zlatna md:text-3xl">{s.naziv}</h3>
            <p className="mx-auto mt-4 max-w-sm leading-relaxed text-siva">{s.opis}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
