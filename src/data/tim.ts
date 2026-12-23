// Ljudi na stranici /tim. Osobe su izmišljene, a slike privremene.
// Za novu sliku: ubaci je u src/slike/tim (omjer 4:5) i promijeni uvoz ispod.
import emrah from "@/slike/tim/emrah.jpg";
import nedim from "@/slike/tim/nedim.jpg";
import neila from "@/slike/tim/neila.jpg";

export const tim = [
  {
    ime: "Neila Hadžić",
    uloga: "Menadžerica teretane",
    opis: "Brine da u Maximusu sve radi kako treba, od rasporeda do opreme. Ako imaš prijedlog ili pitanje o članarini, slobodno joj se obrati.",
    slika: neila,
  },
  {
    ime: "Nedim Kovačević",
    uloga: "Personalni trener",
    opis: "Pomaže ti da složiš program prema svom cilju i formi. Posebno pazi na pravilno izvođenje vježbi, da napreduješ sigurno.",
    slika: nedim,
  },
  {
    ime: "Emrah Begić",
    uloga: "Recepcija i barista",
    opis: "Prvi će te dočekati na ulazu i pomoći da se snađeš. Poslije treninga ti pripremi kafu ili nešto za osvježenje.",
    slika: emrah,
  },
];
