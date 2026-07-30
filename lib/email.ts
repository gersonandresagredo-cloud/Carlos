import { Resend } from "resend";
import type { BookingLead } from "@/lib/calendar";

/**
 * Confirmation email to the lead. Requires RESEND_API_KEY and, for real
 * deliverability, a domain verified in Resend set as BOOKING_FROM_EMAIL
 * (falls back to Resend's shared onboarding@resend.dev sender, which only
 * delivers to the Resend account owner's own inbox — fine for testing,
 * not for real leads). See SETUP.md.
 */
export async function sendConfirmationEmail(lead: BookingLead, slotLabel: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("missing_resend_api_key");
  const from = process.env.BOOKING_FROM_EMAIL || "Carlos <onboarding@resend.dev>";

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from,
    to: lead.contacto,
    subject: "Tu llamada con Carlos está confirmada",
    text: [
      `Hola ${lead.nombre},`,
      "",
      `Tu llamada queda reservada para el ${slotLabel}.`,
      "Te escribiremos a este contacto para confirmarlo. Nos vemos pronto.",
      "",
      "— Carlos",
    ].join("\n"),
  });
}
