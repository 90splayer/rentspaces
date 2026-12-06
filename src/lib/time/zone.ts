/**
 * Time-zone helpers. Framework-free, no dependencies (uses Intl).
 *
 * Schedules are stored as LOCAL wall-clock times of the business (e.g. "09:00 Monday, Africa/Lagos") and instants as UTC.
 * Every conversion between the two goes through this file, so DST rules live in exactly one place.
 * Lagos has no DST, but the same code is tested against zones that do.
 */
export interface Ymd {
  year: number;
  month: number; // 1-12
  day: number;
}

const formatters = new Map<string, Intl.DateTimeFormat>();
function dtf(tz: string): Intl.DateTimeFormat {
  let f = formatters.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    formatters.set(tz, f);
  }
  return f;
}

export function isValidTimeZone(tz: string): boolean {
  try {
    dtf(tz);
    return true;
  } catch {
    return false;
  }
}

/** Wall-clock fields of an instant in a zone. */
export function localParts(utcMs: number, tz: string) {
  const out: Record<string, number> = {};
  for (const p of dtf(tz).formatToParts(new Date(utcMs))) if (p.type !== "literal") out[p.type] = Number(p.value);
  return { year: out.year!, month: out.month!, day: out.day!, hour: out.hour! % 24, minute: out.minute!, second: out.second! };
}

/** Minutes the zone is ahead of UTC at that instant (Lagos: +60). */
export function offsetMinutesAt(utcMs: number, tz: string): number {
  const p = localParts(utcMs, tz);
  const base = Math.floor(utcMs / 1000) * 1000;
  return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - base) / 60_000;
}

/**
 * Wall-clock → instant. `minuteOfDay` may be 1440 (= next local midnight).
 * A wall time that does not exist (DST gap) resolves forward; an ambiguous one (DST overlap) resolves to the first occurrence.
 */
export function zonedToUtc(ymd: Ymd, minuteOfDay: number, tz: string): number {
  const naive = Date.UTC(ymd.year, ymd.month - 1, ymd.day, 0, minuteOfDay);
  const first = naive - offsetMinutesAt(naive, tz) * 60_000;
  const off2 = offsetMinutesAt(first, tz);
  const second = naive - off2 * 60_000;
  return offsetMinutesAt(second, tz) === off2 ? second : first;
}

export const ymdFromUtc = (utcMs: number, tz: string): Ymd => {
  const p = localParts(utcMs, tz);
  return { year: p.year, month: p.month, day: p.day };
};

export const minuteOfLocalDay = (utcMs: number, tz: string): number => {
  const p = localParts(utcMs, tz);
  return p.hour * 60 + p.minute;
};

export function addDays(ymd: Ymd, n: number): Ymd {
  const d = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day + n));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

/** ISO weekday: Monday = 1 … Sunday = 7. */
export function isoWeekday(ymd: Ymd): number {
  const d = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day)).getUTCDay();
  return d === 0 ? 7 : d;
}

export const ymdToString = (y: Ymd) => `${String(y.year).padStart(4, "0")}-${String(y.month).padStart(2, "0")}-${String(y.day).padStart(2, "0")}`;

/** Parses "YYYY-MM-DD", rejecting impossible dates such as 2026-02-30. */
export function parseYmd(s: string): Ymd | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const ymd = { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
  const d = new Date(Date.UTC(ymd.year, ymd.month - 1, ymd.day));
  return d.getUTCFullYear() === ymd.year && d.getUTCMonth() === ymd.month - 1 && d.getUTCDate() === ymd.day ? ymd : null;
}

export const compareYmd = (a: Ymd, b: Ymd) => ymdToString(a).localeCompare(ymdToString(b));
export const startOfLocalDay = (ymd: Ymd, tz: string) => zonedToUtc(ymd, 0, tz);
export const startOfNextLocalDay = (ymd: Ymd, tz: string) => zonedToUtc(addDays(ymd, 1), 0, tz);

export function daysBetween(from: Ymd, toExclusive: Ymd): Ymd[] {
  const out: Ymd[] = [];
  for (let d = from; compareYmd(d, toExclusive) < 0 && out.length < 400; d = addDays(d, 1)) out.push(d);
  return out;
}

/** "09:30" from minutes after midnight (1440 → "24:00"). */
export const formatMinutes = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** "09:30" / "24:00" → minutes, or null when invalid. */
export function parseTimeOfDay(s: string): number | null {
  const m = /^(\d{2}):(\d{2})$/.exec(s);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (min > 59 || h > 24 || (h === 24 && min !== 0)) return null;
  return h * 60 + min;
}
