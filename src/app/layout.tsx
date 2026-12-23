import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import Zaglavlje from "@/components/layout/Zaglavlje";
import Podnozje from "@/components/layout/Podnozje";
import { adresaStranice } from "@/lib/adresa";
import "./globals.css";

// latin-ext sadrži č, ć, š, ž i đ
const anton = Anton({ weight: "400", variable: "--font-anton", subsets: ["latin", "latin-ext"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(adresaStranice),
  openGraph: { type: "website", siteName: "Maximus", locale: "bs_BA" },
  twitter: { card: "summary_large_image" },
  title: { default: "Maximus | Teretana Sarajevo", template: "%s | Maximus" },
  description: "Teretana Maximus u Sarajevu, kod Zetre. Pogledaj članarine i pojedinačne treninge.",
};

// Okvir svake stranice: zaglavlje gore, sadržaj u sredini, podnožje dole.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bs" data-scroll-behavior="smooth" className={`${anton.variable} ${inter.variable} antialiased`}>
      <body className="bg-crna font-sans text-white">
        <a
          href="#sadrzaj"
          className="fixed left-4 top-4 z-50 -translate-y-24 bg-zlatna px-4 py-2 text-black focus:translate-y-0"
        >
          Preskoči na sadržaj
        </a>
        <Zaglavlje />
        <main id="sadrzaj">{children}</main>
        <Podnozje />
      </body>
    </html>
  );
}
