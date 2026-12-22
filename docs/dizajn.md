# Dizajn

Agresivan i moćan: većinom crno, zlatni detalji, bijeli tekst, krupni zbijeni naslovi.

- Boje i fontovi su definisani u `src/app/globals.css` (`@theme`). Koristi klase `bg-crna`, `bg-ugalj`, `text-zlatna`, `font-naslov`.
- Osnovna zlatna je #BD9B5A. Tekst na zlatnoj je crn, jer se bijeli slabo čita.
- Naslovi: Anton, velika slova. Tekst: Inter. Oba učitavaju `latin-ext` zbog naših slova.
- Naslovima ne smanjuj prored ispod 1.15, inače se kvačice sudaraju s redom iznad.
- Klasa `rez` siječe uglove (dugmad, kartice, slika).
- Logo: `src/components/ui/Logo.tsx`, SVG teg sa slovom M u šestouglu i natpis MAXIMUS. Slova su nacrtana, ne zavise od fonta. Ikona kartice preglednika: `src/app/icon.svg`.
- Prvo mobitel, pa tablet (`md`) i računar (`lg`).
