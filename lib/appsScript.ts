/**
 * Thin proxy to the Google Apps Script Web App that owns all booking logic
 * (calendar availability, event creation, lead sheet, confirmation email).
 * The script source lives in appsscript/Code.gs — deploy it once under
 * Carlos's Google account and set APPS_SCRIPT_URL + APPS_SCRIPT_SECRET.
 */

export type Slot = { id: string; label: string };

function config() {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  if (!url || !secret) throw new Error("missing_apps_script_config");
  return { url, secret };
}

export async function fetchAvailability(): Promise<Slot[]> {
  const { url, secret } = config();
  const res = await fetch(`${url}?action=availability&secret=${encodeURIComponent(secret)}`, {
    // Apps Script answers via a 302 to a one-time URL; fetch follows it.
    redirect: "follow",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`availability_http_${res.status}`);
  const data = await res.json();
  if (!data.ok || !Array.isArray(data.slots)) throw new Error(data.error || "availability_failed");
  return data.slots;
}

export async function bookSlot(lead: {
  nombre: string;
  contacto: string;
  motivo: string | null;
  slotId: string;
  slotLabel: string;
}): Promise<{ ok: boolean; error?: string; slots?: Slot[]; warnings?: string[] }> {
  const { url, secret } = config();
  const res = await fetch(url, {
    method: "POST",
    redirect: "follow",
    cache: "no-store",
    // Apps Script only parses e.postData for text/plain-ish bodies reliably;
    // JSON in the body with no preflight-triggering content type keeps the
    // request simple.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "book", secret, ...lead }),
  });
  if (!res.ok) throw new Error(`book_http_${res.status}`);
  return res.json();
}
