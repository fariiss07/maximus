export const datum = (d: Date) =>
  d.toLocaleDateString("bs-BA", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Sarajevo" });
