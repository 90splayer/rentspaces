import "server-only";
import { callFn } from "@/server/db";
import { getEnv } from "@/server/env";
import { imageUrl } from "@/lib/cloudinary";
import { bookableStarts, type ExceptionIv, type Occupancy, type Schedule, type SpaceTerms, type WeeklyRule } from "@/lib/availability/engine";
import { quote, type PriceOption } from "@/lib/pricing";
import { formatMinutes, minuteOfLocalDay, parseYmd, startOfLocalDay, startOfNextLocalDay, ymdFromUtc, ymdToString } from "@/lib/time/zone";
import { PAGE_SIZE, uuidSchema, type SearchParams } from "./params";

export const MIN_NOTICE_MINUTES = 120;
export const MAX_DAYS_AHEAD = 120;
const MIN = 60_000;
const DAY = 86_400_000;

export interface SpaceCard {
  id: string;
  name: string;
  spaceType: string;
  shortDescription: string | null;
  capacity: number;
  hourlyPriceMinor: number;
  businessName: string;
  city: string | null;
  state: string | null;
  address: string | null;
  images: string[];
  amenities: string[];
}
export interface SearchResult {
  total: number;
  page: number;
  pages: number;
  rows: SpaceCard[];
}
export interface Facets {
  total: number;
  cities: { city: string; count: number }[];
  types: { type: string; count: number }[];
  priceMinMinor: number | null;
  priceMaxMinor: number | null;
}
export interface SpaceDetail {
  id: string;
  name: string;
  spaceType: string;
  shortDescription: string | null;
  description: string | null;
  capacity: number;
  minimumDurationMinutes: number;
  maximumDurationMinutes: number | null;
  bookingIncrementMinutes: number;
  hourlyPriceMinor: number;
  currency: string;
  rules: string | null;
  cancellationPolicy: string | null;
  accessibilityInfo: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  timezone: string;
  business: { name: string; description: string | null };
  images: { large: string; thumb: string }[];
  amenities: string[];
  priceOptions: PriceOption[];
  weekly: { weekday: number; startMinute: number; endMinute: number }[];
  durations: number[];
  today: string;
  maxDate: string;
}

const cloud = () => getEnv().CLOUDINARY_CLOUD_NAME;
const pics = (keys: string[], v: "card" | "large" | "thumb") => keys.map((k) => imageUrl(cloud(), k, v)).filter((u): u is string => !!u);

export async function searchSpaces(p: SearchParams): Promise<SearchResult> {
  const r = await callFn<{ total: number; rows: (Omit<SpaceCard, "images"> & { images: string[] })[] }>("mp_search($1,$2,$3,$4,$5,$6,$7,$8)", [
    p.q || null,
    p.city || null,
    p.type || null,
    p.capacity,
    p.maxPriceNaira ? p.maxPriceNaira * 100 : null,
    p.sort === "newest" ? null : p.sort,
    PAGE_SIZE,
    (p.page - 1) * PAGE_SIZE,
  ]);
  return { total: r.total, page: p.page, pages: Math.max(1, Math.ceil(r.total / PAGE_SIZE)), rows: r.rows.map((x) => ({ ...x, images: pics(x.images, "card") })) };
}

export const getFacets = () => callFn<Facets>("mp_facets()", []);

/** Lengths worth offering: the owner's price options first, then whole hours within the allowed range. */
export function durationChoices(s: { minimumDurationMinutes: number; maximumDurationMinutes: number | null; bookingIncrementMinutes: number; priceOptions: PriceOption[] }): number[] {
  const max = Math.min(s.maximumDurationMinutes ?? 12 * 60, 12 * 60);
  const set = new Set<number>();
  for (const o of s.priceOptions) if (o.durationMinutes >= s.minimumDurationMinutes && o.durationMinutes <= max) set.add(o.durationMinutes);
  set.add(s.minimumDurationMinutes);
  for (let m = 60; m <= max && set.size < 12; m += 60) if (m >= s.minimumDurationMinutes && m % s.bookingIncrementMinutes === 0) set.add(m);
  return [...set].filter((m) => m % s.bookingIncrementMinutes === 0 && m >= s.minimumDurationMinutes && m <= max).sort((a, b) => a - b);
}

export async function getSpace(id: string, opts: { now?: number } = {}): Promise<SpaceDetail | null> {
  if (!uuidSchema.safeParse(id).success) return null;
  const s = await callFn<(Omit<SpaceDetail, "images" | "durations" | "today" | "maxDate"> & { images: string[] }) | null>("mp_space($1::uuid)", [id]);
  if (!s) return null;
  const now = opts.now ?? Date.now();
  const large = pics(s.images, "large");
  const thumb = pics(s.images, "thumb");
  return {
    ...s,
    images: large.map((l, i) => ({ large: l, thumb: thumb[i] ?? l })),
    durations: durationChoices(s),
    today: ymdToString(ymdFromUtc(now, s.timezone)),
    maxDate: ymdToString(ymdFromUtc(now + MAX_DAYS_AHEAD * DAY, s.timezone)),
  };
}

export async function listSpaceIds(): Promise<{ id: string; name: string; updatedAt: string }[]> {
  return callFn("mp_space_ids()", []);
}

export interface Facts {
  timezone: string;
  space: { hourlyPriceMinor: number; currency: string; minimumDurationMinutes: number; maximumDurationMinutes: number | null; bookingIncrementMinutes: number; setupBufferMinutes: number; cleanupBufferMinutes: number; capacity: number; name: string };
  rules: WeeklyRule[];
  exceptions: { type: ExceptionIv["type"]; startsAt: string; endsAt: string }[];
  occupancies: { start: string; end: string; setup: number; cleanup: number }[];
  priceOptions: PriceOption[];
}

export interface SlotsDto {
  date: string;
  timezone: string;
  durationMinutes: number;
  priceMinor: number | null;
  slots: { start: string; endLabel: string }[];
  message: string | null;
}

export class MarketplaceError extends Error {
  constructor(public status: number, message: string, public code = "ERROR", public fieldErrors?: Record<string, string>) {
    super(message);
  }
}

export const loadFacts = (spaceId: string, fromMs: number, toMs: number) =>
  callFn<Facts | null>("mp_space_facts($1::uuid, $2::timestamptz, $3::timestamptz)", [spaceId, new Date(fromMs).toISOString(), new Date(toMs).toISOString()]);

/** The venue's rules and calendar in the shapes the availability engine wants. */
export function engineInputs(f: Facts): { terms: SpaceTerms; schedule: Schedule; occupancies: Occupancy[] } {
  const tz = f.timezone;
  return {
    terms: { operationalStatus: "active", minimumDurationMinutes: f.space.minimumDurationMinutes, maximumDurationMinutes: f.space.maximumDurationMinutes, bookingIncrementMinutes: f.space.bookingIncrementMinutes, setupBufferMinutes: f.space.setupBufferMinutes, cleanupBufferMinutes: f.space.cleanupBufferMinutes },
    schedule: { tz, rules: f.rules, exceptions: f.exceptions.map((e, i) => ({ id: `e${i}`, type: e.type, start: Date.parse(e.startsAt), end: Date.parse(e.endsAt), reason: null })) },
    occupancies: f.occupancies.map((o, i) => ({ id: `o${i}`, start: Date.parse(o.start), end: Date.parse(o.end), setupBeforeMinutes: o.setup, cleanupAfterMinutes: o.cleanup, kind: "confirmed" as const })),
  };
}

/** The start times a renter may pick: the same engine the venue's staff use, minus anything too soon or too far ahead. */
export async function listSlots(spaceId: string, q: { date: string; durationMinutes: number }, opts: { now?: number } = {}): Promise<SlotsDto> {
  if (!uuidSchema.safeParse(spaceId).success) throw new MarketplaceError(404, "This space isn't available.");
  const ymd = parseYmd(q.date);
  if (!ymd) throw new MarketplaceError(422, "Choose a real date.");
  const now = opts.now ?? Date.now();
  // The venue's zone comes back with the facts, so read a window a couple of days either side of the date (zones differ from UTC by under a day).
  const utcDay = Date.UTC(ymd.year, ymd.month - 1, ymd.day);
  const wide = await loadFacts(spaceId, utcDay - 2 * DAY, utcDay + 3 * DAY + q.durationMinutes * MIN);
  if (!wide) throw new MarketplaceError(404, "This space isn't available.");
  const tz = wide.timezone;
  const dayStart = startOfLocalDay(ymd, tz);
  const dayEnd = startOfNextLocalDay(ymd, tz);
  const base = { date: q.date, timezone: tz, durationMinutes: q.durationMinutes, priceMinor: quote({ hourlyPriceMinor: wide.space.hourlyPriceMinor, options: wide.priceOptions, durationMinutes: q.durationMinutes, currency: wide.space.currency })?.basePriceMinor ?? null };
  if (dayEnd <= now) return { ...base, slots: [], message: "That date has passed." };
  if (dayStart > now + MAX_DAYS_AHEAD * DAY) return { ...base, slots: [], message: `Bookings open up to ${MAX_DAYS_AHEAD} days ahead.` };
  if (q.durationMinutes < wide.space.minimumDurationMinutes || (wide.space.maximumDurationMinutes && q.durationMinutes > wide.space.maximumDurationMinutes) || q.durationMinutes % wide.space.bookingIncrementMinutes !== 0) {
    return { ...base, slots: [], message: "This space can't be booked for that length." };
  }
  const f = wide;
  const { terms, schedule, occupancies } = engineInputs(f);
  const earliest = now + MIN_NOTICE_MINUTES * MIN;
  const slots = bookableStarts({ space: terms, schedule, occupancies, now, ymd, durationMinutes: q.durationMinutes })
    .filter((s) => s.start >= earliest)
    .map((s) => ({ start: formatMinutes(minuteOfLocalDay(s.start, tz)), endLabel: formatMinutes(minuteOfLocalDay(s.end, tz)) }));
  return { ...base, slots, message: slots.length ? null : "No times are free on this date. Try another day or a shorter length." };
}
