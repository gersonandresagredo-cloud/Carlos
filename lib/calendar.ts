import { google } from "googleapis";
import { getGoogleAuth } from "@/lib/googleAuth";
import { resolveSlot } from "@/lib/slots";

export type BookingLead = {
  motivo: string | null;
  nombre: string;
  contacto: string;
  slot: string;
};

export function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

/** Creates the calendar event for a confirmed slot. Returns the event id + htmlLink. */
export async function createBookingEvent(lead: BookingLead) {
  const calendarId = process.env.GOOGLE_CALENDAR_ID || "info@soygerson.com";
  const resolved = resolveSlot(lead.slot);
  if (!resolved) throw new Error(`unrecognized_slot:${lead.slot}`);

  const auth = getGoogleAuth(["https://www.googleapis.com/auth/calendar"]);
  const calendar = google.calendar({ version: "v3", auth });

  const attendees = isEmail(lead.contacto) ? [{ email: lead.contacto, displayName: lead.nombre }] : undefined;

  const res = await calendar.events.insert({
    calendarId,
    sendUpdates: attendees ? "all" : "none",
    requestBody: {
      summary: `Llamada con ${lead.nombre}${lead.motivo ? ` (${lead.motivo})` : ""}`,
      description: [
        `Lead desde la web de Carlos.`,
        `Motivo: ${lead.motivo || "sin especificar"}`,
        `Contacto: ${lead.contacto || "sin especificar"}`,
      ].join("\n"),
      start: { dateTime: resolved.startLocal, timeZone: resolved.timeZone },
      end: { dateTime: resolved.endLocal, timeZone: resolved.timeZone },
      attendees,
    },
  });

  return { eventId: res.data.id, htmlLink: res.data.htmlLink, start: resolved.startLocal };
}
