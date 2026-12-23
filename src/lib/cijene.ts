// Jedino mjesto za popust i ispis cijena proizvoda. Cijene su cijeli brojevi u feninzima.
export const POPUST_ZA_CLANOVE = 5; // u procentima

export const cijenaZaClana = (feninzi: number) => Math.round((feninzi * (100 - POPUST_ZA_CLANOVE)) / 100);

export const uKM = (feninzi: number) => `${(feninzi / 100).toFixed(2).replace(".", ",")} KM`;
