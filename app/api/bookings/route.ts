import { NextResponse } from "next/server";
import { createBookingEvent, isEmail, type BookingLead } from "@/lib/calendar";
import { appendLeadRow } from "@/lib/sheets";
import { sendConfirmationEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Partial<BookingLead>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const nombre = (body.nombre || "").toString().trim();
  const contacto = (body.contacto || "").toString().trim();
  const slot = (body.slot || "").toString().trim();
  const motivo = body.motivo ? String(body.motivo) : null;

  if (!nombre || !contacto || !slot) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const lead: BookingLead = { nombre, contacto, slot, motivo };
  const warnings: string[] = [];

  let eventId: string | null | undefined;
  let eventLink: string | null | undefined;
  try {
    const event = await createBookingEvent(lead);
    eventId = event.eventId;
    eventLink = event.htmlLink;
  } catch (err) {
    console.error("createBookingEvent failed", err);
    return NextResponse.json({ ok: false, error: "calendar_failed" }, { status: 502 });
  }

  try {
    await appendLeadRow(lead, eventLink ?? undefined);
  } catch (err) {
    console.error("appendLeadRow failed", err);
    warnings.push("lead_log_failed");
  }

  if (isEmail(contacto)) {
    try {
      await sendConfirmationEmail(lead, slot);
    } catch (err) {
      console.error("sendConfirmationEmail failed", err);
      warnings.push("email_failed");
    }
  } else {
    warnings.push("contacto_not_email_no_confirmation_sent");
  }

  return NextResponse.json({ ok: true, eventId, eventLink, warnings });
}
