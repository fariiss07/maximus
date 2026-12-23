import Dugme from "@/components/ui/Dugme";
import { dajKorisnika, imaPremium } from "@/lib/korisnik";

// Serverska komponenta: link grupe se čita i šalje samo članu s aktivnom Premium članarinom.
export default async function WhatsAppDugme() {
  const korisnik = await dajKorisnika();
  if (!korisnik || !(await imaPremium(korisnik.id))) return <Dugme href="/clanarine">Postani premium član</Dugme>;

  const link = process.env.WHATSAPP_GROUP_URL;
  if (!link) return <p className="naslov text-2xl text-zlatna">Grupa uskoro</p>;
  return <Dugme href={link}>Uđi u WhatsApp grupu</Dugme>;
}
