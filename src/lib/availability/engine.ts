/**
 * The authoritative availability engine. PURE: no database, no clock, no framework.
 * Every booking channel (staff screens now, the marketplace later) and the booking transaction itself must go through
 * `checkInterval`, so "is this bookable?" has exactly one definition.
 *
 * PRECEDENCE (explicit, per PRD 5.4-B). For each LOCAL calendar date of the business:
 *   1. Base hours = the date's "special hours" windows if any exist for that date; otherwise the weekly rules for its weekday.
 *   2. Subtract every closure/block exception (closed, blocked, maintenance, private_event). These always win, even over special hours.
 *   3. Subtract time occupied by other bookings, INCLUDING their setup/cleanup buffers (see below).
 *
 * BUFFERS (PRD 5.4-C): an occupancy blocks [start - setup, end + cleanup). A new booking blocks the same way using the space's
 * current buffers. Two bookings conflict when those ranges overlap, so the gap needed = first.cleanup + second.setup.
 * Buffers may extend outside opening hours (staff can set up before opening); the booking itself must sit inside open hours.
 */
import { addDays, daysBetween, isoWeekday, minuteOfLocalDay, startOfLocalDay, startOfNextLocalDay, type Ymd, ymdFromUtc, ymdToString, zonedToUtc } from "@/lib/time/zone";
import { clip, contains, type Interval, normalize, overlaps, subtract } from "./intervals";

export type ExceptionType = "closed" | "blocked" | "maintenance" | "private_event" | "special_hours";
/** Types that REMOVE time. special_hours is different: it REPLACES the weekly hours for its date. */
export const SUBTRACTIVE_TYPES: readonly ExceptionType[] = ["closed", "blocked", "maintenance", "private_event"];
export const isSubtractive = (t: ExceptionType) => SUBTRACTIVE_TYPES.includes(t);

export interface WeeklyRule {
  weekday: number; // 1 = Monday … 7 = Sunday
  startMinute: number; // minutes after local midnight
  endMinute: number; // up to 1440
  effectiveFrom: string | null; // inclusive "YYYY-MM-DD"
  effectiveUntil: string | null; // inclusive
}

export interface ExceptionIv extends Interval {
  id: string;
  type: ExceptionType;
  reason: string | null;
}

export interface Occupancy extends Interval {
  id: string;
  setupBeforeMinutes: number;
  cleanupAfterMinutes: number;
  kind: "confirmed" | "pending" | "hold" | "offline";
}

export interface Schedule {
  tz: string;
  rules: WeeklyRule[];
  exceptions: ExceptionIv[];
}

export interface SpaceTerms {
  operationalStatus: "draft" | "active" | "temporarily_unavailable" | "archived";
  minimumDurationMinutes: number;
  maximumDurationMinutes: number | null;
  bookingIncrementMinutes: number;
  setupBufferMinutes: number;
  cleanupBufferMinutes: number;
}

const MIN = 60_000;

// ───────────────────────── schedule resolution ─────────────────────────
function weeklyWindows(ymd: Ymd, s: Schedule): Interval[] {
  const key = ymdToString(ymd);
  const wd = isoWeekday(ymd);
  return s.rules
    .filter((r) => r.weekday === wd && (!r.effectiveFrom || key >= r.effectiveFrom) && (!r.effectiveUntil || key <= r.effectiveUntil))
    .map((r) => ({ start: zonedToUtc(ymd, r.startMinute, s.tz), end: zonedToUtc(ymd, r.endMinute, s.tz) }));
}

/** Hours for one local date BEFORE closures are subtracted. */
export function baseWindowsForDate(ymd: Ymd, s: Schedule): { windows: Interval[]; source: "weekly" | "special_hours" } {
  const dayStart = startOfLocalDay(ymd, s.tz);
  const dayEnd = startOfNextLocalDay(ymd, s.tz);
  const special = s.exceptions.filter((e) => e.type === "special_hours" && e.start >= dayStart && e.start < dayEnd);
  if (special.length) return { windows: clip(special, { start: dayStart, end: dayEnd }), source: "special_hours" };
  return { windows: normalize(weeklyWindows(ymd, s)), source: "weekly" };
}

const blockers = (s: Schedule) => s.exceptions.filter((e) => isSubtractive(e.type));

/** Open hours for one local date: base hours minus closures. */
export function openWindowsForDate(ymd: Ymd, s: Schedule): Interval[] {
  return subtract(baseWindowsForDate(ymd, s).windows, blockers(s));
}

export interface DayDescription {
  ymd: Ymd;
  source: "weekly" | "special_hours";
  dayStart: number;
  dayEnd: number;
  base: Interval[];
  open: Interval[];
  /** Exceptions that touch this date (clipped to it), for drawing on a calendar. */
  events: (ExceptionIv & { clippedStart: number; clippedEnd: number })[];
}

export function describeDays(from: Ymd, toExclusive: Ymd, s: Schedule): DayDescription[] {
  return daysBetween(from, toExclusive).map((ymd) => {
    const dayStart = startOfLocalDay(ymd, s.tz);
    const dayEnd = startOfNextLocalDay(ymd, s.tz);
    const { windows, source } = baseWindowsForDate(ymd, s);
    const events = s.exceptions
      .filter((e) => overlaps(e, { start: dayStart, end: dayEnd }))
      .map((e) => ({ ...e, clippedStart: Math.max(e.start, dayStart), clippedEnd: Math.min(e.end, dayEnd) }))
      .sort((a, b) => a.clippedStart - b.clippedStart);
    return { ymd, source, dayStart, dayEnd, base: windows, open: subtract(windows, blockers(s)), events };
  });
}

// ───────────────────────── bookability ─────────────────────────
export type ReasonCode =
  | "SPACE_NOT_ACTIVE"
  | "INVALID_RANGE"
  | "NOT_ON_INCREMENT"
  | "BELOW_MIN_DURATION"
  | "ABOVE_MAX_DURATION"
  | "IN_THE_PAST"
  | "OUTSIDE_OPERATING_HOURS"
  | "BLOCKED_BY_EXCEPTION"
  | "CONFLICTS_WITH_BOOKING";

export interface Reason {
  code: ReasonCode;
  /** Present for BLOCKED_BY_EXCEPTION / CONFLICTS_WITH_BOOKING. */
  refId?: string;
  refType?: string;
  detail?: string;
}

export interface CheckResult {
  bookable: boolean;
  reasons: Reason[];
}

interface Context {
  base: Interval[];
  blocks: ExceptionIv[];
}

/** Hours and closures covering [from, to) once, so many candidate slots can be tested cheaply. */
function buildContext(s: Schedule, from: number, to: number): Context {
  const first = ymdFromUtc(from, s.tz);
  const last = ymdFromUtc(Math.max(from, to - 1), s.tz);
  const base: Interval[] = [];
  // include the neighbouring days so windows that touch midnight merge across it (overnight bookings)
  for (const ymd of daysBetween(addDays(first, -1), addDays(last, 2))) base.push(...baseWindowsForDate(ymd, s).windows);
  return { base: normalize(base), blocks: blockers(s) };
}

function evaluate(ctx: Context, space: SpaceTerms, schedule: Schedule, occupancies: Occupancy[], start: number, end: number, now: number, allowPast: boolean): CheckResult {
  const reasons: Reason[] = [];
  if (space.operationalStatus !== "active") reasons.push({ code: "SPACE_NOT_ACTIVE", detail: space.operationalStatus });
  if (!(end > start)) return { bookable: false, reasons: [...reasons, { code: "INVALID_RANGE" }] };

  const minutes = (end - start) / MIN;
  if (!Number.isInteger(minutes)) reasons.push({ code: "NOT_ON_INCREMENT", detail: "duration" });
  else {
    if (minutes % space.bookingIncrementMinutes !== 0) reasons.push({ code: "NOT_ON_INCREMENT", detail: "duration" });
    if (minutes < space.minimumDurationMinutes) reasons.push({ code: "BELOW_MIN_DURATION" });
    if (space.maximumDurationMinutes != null && minutes > space.maximumDurationMinutes) reasons.push({ code: "ABOVE_MAX_DURATION" });
  }
  if (minuteOfLocalDay(start, schedule.tz) % space.bookingIncrementMinutes !== 0 || start % MIN !== 0) reasons.push({ code: "NOT_ON_INCREMENT", detail: "start" });
  // Time that has already started may still be recorded when allowPast is set (a walk-in is under way), but time that is over never can.
  if (start < now && (!allowPast || end <= now)) reasons.push({ code: "IN_THE_PAST" });

  const iv = { start, end };
  if (!contains(ctx.base, iv)) reasons.push({ code: "OUTSIDE_OPERATING_HOURS" });
  for (const b of ctx.blocks.filter((e) => overlaps(e, iv))) reasons.push({ code: "BLOCKED_BY_EXCEPTION", refId: b.id, refType: b.type, detail: b.reason ?? undefined });

  const mine = { start: start - space.setupBufferMinutes * MIN, end: end + space.cleanupBufferMinutes * MIN };
  for (const o of occupancies) {
    const theirs = { start: o.start - o.setupBeforeMinutes * MIN, end: o.end + o.cleanupAfterMinutes * MIN };
    if (overlaps(mine, theirs)) reasons.push({ code: "CONFLICTS_WITH_BOOKING", refId: o.id, refType: o.kind });
  }
  return { bookable: reasons.length === 0, reasons };
}

export interface CheckArgs {
  space: SpaceTerms;
  schedule: Schedule;
  occupancies: Occupancy[];
  start: number;
  end: number;
  now: number;
  /** Staff recording something that already happened may allow past start times. */
  allowPast?: boolean;
}

/** THE definition of "can this interval be booked?". Returns every reason it cannot, not just the first. */
export function checkInterval(a: CheckArgs): CheckResult {
  const ctx = buildContext(a.schedule, a.start, Math.max(a.end, a.start + MIN));
  return evaluate(ctx, a.space, a.schedule, a.occupancies, a.start, a.end, a.now, a.allowPast ?? false);
}

export interface Slot {
  start: number;
  end: number;
}

/** Every start time on a local date (on the booking step) at which `durationMinutes` is bookable. */
export function bookableStarts(a: Omit<CheckArgs, "start" | "end"> & { ymd: Ymd; durationMinutes: number }): Slot[] {
  const { schedule, space } = a;
  const dayStart = startOfLocalDay(a.ymd, schedule.tz);
  const dayEnd = startOfNextLocalDay(a.ymd, schedule.tz);
  const ctx = buildContext(schedule, dayStart, dayEnd + a.durationMinutes * MIN);
  const out: Slot[] = [];
  for (let m = 0; m < 1440; m += space.bookingIncrementMinutes) {
    const start = zonedToUtc(a.ymd, m, schedule.tz);
    if (start < dayStart || start >= dayEnd) continue; // skipped by a DST gap
    const end = start + a.durationMinutes * MIN;
    if (evaluate(ctx, space, schedule, a.occupancies, start, end, a.now, a.allowPast ?? false).bookable) out.push({ start, end });
  }
  return out;
}
