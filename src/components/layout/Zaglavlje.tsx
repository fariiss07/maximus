import Dugme from "@/components/ui/Dugme";
import Logo from "@/components/ui/Logo";
import PocetnaLink from "@/components/ui/PocetnaLink";
import Meni from "./Meni";

export default function Zaglavlje() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-crna/85 backdrop-blur-sm">
      <div className="flex h-20 items-center justify-between px-4 md:px-8">
        <PocetnaLink aria-label="Maximus, početna">
          <Logo className="h-12 w-auto md:h-14" />
        </PocetnaLink>
        <div className="flex items-center gap-1 md:gap-6">
          <Dugme href="/#clanarine" malo>Učlani se</Dugme>
          <Meni />
        </div>
      </div>
    </header>
  );
}
