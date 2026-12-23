import type { Metadata } from "next";
import Navigacija from "@/components/admin/Navigacija";
import { zahtijevajAdmina } from "@/lib/admin";

export const metadata: Metadata = {
  title: { default: "Admin panel", template: "%s | Admin | Maximus" },
  description: "Panel za vlasnika teretane.",
  robots: { index: false, follow: false },
};

// Cijeli panel čeka provjeru na serveru: ko nije admin, ne dobije ništa od stranice.
export const instant = false;

export default async function AdminOkvir({ children }: { children: React.ReactNode }) {
  await zahtijevajAdmina();
  return (
    <section className="mx-auto min-h-[85svh] max-w-7xl px-4 pb-20 pt-28 md:px-8 md:pt-32">
      <p className="naslov mb-4 text-xl text-zlatna">Admin panel</p>
      <Navigacija />
      {children}
    </section>
  );
}
