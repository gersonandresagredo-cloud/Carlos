const WEEKDAYS: Record<string, number> = { Dom: 0, Lun: 1, Mar: 2, Mié: 3, Jue: 4, Vie: 5, Sáb: 6 };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The booking widget only ever offers fixed weekly slots like "Mar · 10:00"
 * (a demo schedule, not real availability) — this resolves one to the next
 * matching calendar date and returns Google Calendar API-ready local
 * datetime strings (paired with a timeZone field, not a UTC offset).
 */
export function resolveSlot(label: string, durationMinutes = 30) {
  const m = label.match(/^(\S+)\s*·\s*(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const [, dayName, hh, mm] = m;
  const targetDow = WEEKDAYS[dayName];
  if (targetDow === undefined) return null;

  const now = new Date();
  const todayDow = now.getUTCDay();
  let deltaDays = (targetDow - todayDow + 7) % 7;

  const hour = Number(hh);
  const minute = Number(mm);
  if (deltaDays === 0) {
    const nowMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    if (hour * 60 + minute <= nowMinutes) deltaDays = 7;
  }

  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + deltaDays));
  const y = date.getUTCFullYear();
  const mo = date.getUTCMonth() + 1;
  const d = date.getUTCDate();

  const startLocal = `${y}-${pad(mo)}-${pad(d)}T${pad(hour)}:${pad(minute)}:00`;
  const endDate = new Date(Date.UTC(y, mo - 1, d, hour, minute + durationMinutes));
  const endLocal = `${endDate.getUTCFullYear()}-${pad(endDate.getUTCMonth() + 1)}-${pad(endDate.getUTCDate())}T${pad(endDate.getUTCHours())}:${pad(endDate.getUTCMinutes())}:00`;

  return { startLocal, endLocal, timeZone: "Europe/Madrid" };
}
