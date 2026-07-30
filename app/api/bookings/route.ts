import { NextResponse } from "next/server";
import { bookSlot } from "@/lib/appsScript";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const nombre = String(body.nombre || "").trim();
  const contacto = String(body.contacto || "").trim();
  const slotId = String(body.slotId || "").trim();
  const slotLabel = String(body.slotLabel || slotId).trim();
  const motivo = body.motivo ? String(body.motivo) : null;

  if (!nombre || !contacto || !slotId) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  try {
    const result = await bookSlot({ nombre, contacto, motivo, slotId, slotLabel });
    if (!result.ok) {
      const status = result.error === "slot_taken" ? 409 : 502;
      return NextResponse.json(result, { status });
    }
    return NextResponse.json(result);
  } catch (err) {
    console.error("booking failed", err);
    return NextResponse.json({ ok: false, error: "booking_failed" }, { status: 502 });
  }
}
