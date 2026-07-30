import { NextResponse } from "next/server";
import { fetchAvailability } from "@/lib/appsScript";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const slots = await fetchAvailability();
    return NextResponse.json({ ok: true, slots });
  } catch (err) {
    console.error("availability failed", err);
    return NextResponse.json({ ok: false, error: "availability_failed" }, { status: 502 });
  }
}
