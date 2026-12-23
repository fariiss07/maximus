import type { proizvod } from "@/db/shema";

export type Proizvod = typeof proizvod.$inferSelect;
