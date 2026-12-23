// Kategorije i oblici slika proizvoda. Sami proizvodi su u bazi.
export const kategorije = [
  { id: "snaga", naziv: "Proteini i snaga" },
  { id: "zdravlje", naziv: "Vitamini i zdravlje" },
  { id: "hrana", naziv: "Hrana" },
  { id: "oprema", naziv: "Oprema" },
] as const;
export type Kategorija = (typeof kategorije)[number]["id"];

export const oblici = ["tegla", "bocica", "kesica", "boca", "sejker", "rukavice"] as const;
export type Oblik = (typeof oblici)[number];
