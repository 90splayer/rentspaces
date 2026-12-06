/** Human-readable labels in the business's own time zone. Framework-free. */
import { formatMinutes, isoWeekday, minuteOfLocalDay, startOfLocalDay, startOfNextLocalDay, ymdFromUtc } from "@/lib/time/zone";

// Labels are built from fixed name tables, NOT Intl formatting, because Intl output (commas, spacing) differs between runtimes.
export const WEEKDAYS_LONG = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export const WEEKDAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] as const;
export const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** "Mon 26 Oct" (or "Mon 26 Oct 2026"). */
export function dayLabel(utcMs: number, tz: string, withYear = false): string {
  const ymd = ymdFromUtc(utcMs, tz);
  return `${WEEKDAYS_SHORT[isoWeekday(ymd) - 1]} ${ymd.day} ${MONTHS_SHORT[ymd.month - 1]}${withYear ? ` ${ymd.year}` : ""}`;
}
export const timeLabel = (utcMs: number, tz: string) => formatMinutes(minuteOfLocalDay(utcMs, tz));

const isMidnight = (utcMs: number, tz: string) => startOfLocalDay(ymdFromUtc(utcMs, tz), tz) === utcMs;

/** "Mon 26 Oct (all day)", "Mon 26 Oct – Wed 28 Oct (all day)", or "Mon 26 Oct, 09:00–11:00". */
export function describeRange(start: number, end: number, tz: string): string {
  if (isMidnight(start, tz) && isMidnight(end, tz)) {
    const lastDay = end - 1;
    return ymdFromUtc(start, tz).day === ymdFromUtc(lastDay, tz).day && end - start <= 25 * 3_600_000
      ? `${dayLabel(start, tz)} (all day)`
      : `${dayLabel(start, tz)} – ${dayLabel(lastDay, tz)} (all day)`;
  }
  const sameDay = startOfNextLocalDay(ymdFromUtc(start, tz), tz) >= end;
  return sameDay ? `${dayLabel(start, tz)}, ${timeLabel(start, tz)}–${timeLabel(end, tz) === "00:00" ? "24:00" : timeLabel(end, tz)}` : `${dayLabel(start, tz)} ${timeLabel(start, tz)} → ${dayLabel(end, tz)} ${timeLabel(end, tz)}`;
}
