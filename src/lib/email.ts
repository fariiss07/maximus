import "server-only"; // ključ i privatni email nikad ne smiju u preglednik

// Šalje poruku vlasniku teretane preko servisa Resend (https://resend.com).
// Bez RESEND_API_KEY ili CONTACT_EMAIL slanje nije uključeno.
export const emailUkljucen = () => Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL);

export async function posaljiVlasniku(poruka: { naslov: string; tekst: string; odgovorNa: string }) {
  const odgovor = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // Probna adresa pošiljaoca: stiže samo na email kojim je otvoren Resend račun.
      from: "Maximus <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL],
      reply_to: poruka.odgovorNa,
      subject: poruka.naslov,
      text: poruka.tekst,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!odgovor.ok) throw new Error(`Resend: ${odgovor.status} ${await odgovor.text()}`);
}
