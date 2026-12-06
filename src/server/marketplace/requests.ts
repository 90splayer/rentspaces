import "server-only";
import { z } from "zod";
import { callFn } from "@/server/db";
import { getSiteEnv } from "@/server/env";
import { trySendEmail } from "@/server/email";
import { newMarketplaceRequestEmail, requestCancelledEmail, requestSentEmail } from "@/server/email/templates";
import { limit } from "@/server/auth/service";
import type { Renter } from "@/server/auth/session";
import { newRequestReference } from "@/server/security";
import { checkInterval } from "@/lib/availability/engine";
import { describeRange } from "@/lib/format-range";
import { naira } from "@/lib/format";
import { phoneKey } from "@/lib/phone";
import { quote } from "@/lib/pricing";
import { parseTimeOfDay, parseYmd, zonedToUtc } from "@/lib/time/zone";
import { engineInputs, loadFacts, MarketplaceError, MAX_DAYS_AHEAD, MIN_NOTICE_MINUTES } from "./service";
import { uuidSchema } from "./params";

const MIN = 60_000;
const DAY = 86_400_000;

export const requestInput = z.object({
  spaceId: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Choose a start time"),
  durationMinutes: z.coerce.number().int().min(15).max(24 * 60),
  phone: z.string().trim().min(7, "Enter a phone number the venue can call").max(30, "That phone number is too long"),
  guests: z.preprocess((v) => (v === "" || v === null || v === undefined ? null : Number(v)), z.number().int().min(1, "At least 1 person").max(100_000).nullable()),
  message: z.preprocess((v) => (typeof v === "string" && v.trim() ? v.trim() : null), z.string().max(1000, "At most 1000 characters").nullable()),
});
export type RequestInput = z.infer<typeof requestInput>;

const DB_ERRORS: Record<string, () => MarketplaceError> = {
  mp_user_not_allowed: () => new MarketplaceError(403, "Please confirm your email and sign in to send a request.", "NOT_ALLOWED"),
  mp_space_closed: () => new MarketplaceError(404, "This space isn't available for requests right now.", "SPACE_CLOSED"),
  mp_in_past: () => new MarketplaceError(422, "Please choose a time in the future.", "IN_PAST"),
  mp_bad_duration: () => new MarketplaceError(422, "This space can't be booked for that length.", "BAD_DURATION"),
  mp_too_many_guests: () => new MarketplaceError(422, "That is more people than this space holds.", "OVER_CAPACITY", { guests: "That is more people than this space holds." }),
  mp_bad_phone: () => new MarketplaceError(422, "Enter a phone number the venue can call.", "BAD_PHONE", { phone: "Enter a phone number the venue can call" }),
  mp_too_many_open: () => new MarketplaceError(409, "You already have 5 requests waiting. Please wait for answers, or cancel one first.", "TOO_MANY_OPEN"),
  mp_duplicate: () => new MarketplaceError(409, "You already have a request for this space at an overlapping time.", "DUPLICATE"),
  mp_inbox_full: () => new MarketplaceError(409, "This venue can't take more online requests right now. Please try again later.", "INBOX_FULL"),
  mp_not_found: () => new MarketplaceError(404, "We couldn't find that request.", "NOT_FOUND"),
  mp_not_open: () => new MarketplaceError(409, "This request has already been answered, so it can't be cancelled here. Contact the venue if your plans changed.", "NOT_OPEN"),
};
function translate(e: unknown): never {
  const msg = String((e as Error)?.message ?? "");
  const known = Object.keys(DB_ERRORS).find((k) => msg.includes(k));
  if (known) throw DB_ERRORS[known]!();
  throw e;
}

export interface SentRequest {
  reference: string;
  when: string;
  spaceName: string;
  businessName: string;
  indicativeTotalMinor: number;
  emailSent: boolean;
}

/**
 * A signed-in renter asks for a time. It is checked again here against the same availability engine the venue's staff use, with the
 * same notice and horizon limits, but nothing is reserved: the venue decides in Spacity, and creating the booking checks everything again.
 */
export async function sendRequest(user: Renter, raw: unknown, opts: { now?: number } = {}): Promise<SentRequest> {
  const parsed = requestInput.safeParse(raw);
  if (!parsed.success) {
    const f: Record<string, string> = {};
    for (const i of parsed.error.issues) f[String(i.path[0])] ??= i.message;
    throw new MarketplaceError(422, "Please fix the highlighted fields.", "VALIDATION", f);
  }
  const input = parsed.data;
  const now = opts.now ?? Date.now();
  await limit(`request:user:${user.id}`, 10, 3600);
  const ymd = parseYmd(input.date);
  const minute = parseTimeOfDay(input.startTime);
  if (!ymd || minute === null) throw new MarketplaceError(422, "Choose a real date and time.");
  const key = phoneKey(input.phone);
  if (!key) throw new MarketplaceError(422, "Enter a phone number the venue can call.", "BAD_PHONE", { phone: "Enter a phone number the venue can call" });

  const utcDay = Date.UTC(ymd.year, ymd.month - 1, ymd.day);
  const f = await loadFacts(input.spaceId, utcDay - 2 * DAY, utcDay + 3 * DAY + input.durationMinutes * MIN);
  if (!f) throw new MarketplaceError(404, "This space isn't available for requests right now.", "SPACE_CLOSED");
  const tz = f.timezone;
  const start = zonedToUtc(ymd, minute, tz);
  const end = start + input.durationMinutes * MIN;
  if (start < now + MIN_NOTICE_MINUTES * MIN) throw new MarketplaceError(422, `Please choose a time at least ${MIN_NOTICE_MINUTES / 60} hours from now. For anything sooner, contact the venue.`, "TOO_SOON");
  if (start > now + MAX_DAYS_AHEAD * DAY) throw new MarketplaceError(422, `Requests open up to ${MAX_DAYS_AHEAD} days ahead.`, "TOO_FAR");
  if (input.guests && input.guests > f.space.capacity) throw new MarketplaceError(422, `This space holds up to ${f.space.capacity} people.`, "OVER_CAPACITY", { guests: `This space holds up to ${f.space.capacity} people.` });
  const { terms, schedule, occupancies } = engineInputs(f);
  if (!checkInterval({ space: terms, schedule, occupancies, start, end, now }).bookable) throw new MarketplaceError(409, "That time is no longer available. Please pick another.", "SLOT_UNAVAILABLE");
  const priced = quote({ hourlyPriceMinor: f.space.hourlyPriceMinor, options: f.priceOptions, durationMinutes: input.durationMinutes, currency: f.space.currency });
  if (!priced) throw new MarketplaceError(422, "This space can't be requested online yet.");

  type Result = { blocked?: true; id: string; businessId: string; businessName: string; spaceName: string; contactEmail: string | null; contactPhone: string | null; ownerEmails: string[] };
  let result: Result | undefined;
  let reference = "";
  for (let i = 0; i < 4 && !result; i++) {
    reference = newRequestReference();
    try {
      result = await callFn<Result>("mp_submit_request($1::uuid, $2::uuid, $3, $4, $5, $6::timestamptz, $7::timestamptz, $8::integer, $9, $10::integer)", [
        user.id, input.spaceId, reference, input.phone, key, new Date(start).toISOString(), new Date(end).toISOString(), input.guests, input.message, priced.basePriceMinor,
      ]);
    } catch (e) {
      const code = (e as { code?: string }).code;
      if (code === "23505" && /reference/.test(String((e as Error).message))) continue; // reference collision: try another
      translate(e);
    }
  }
  if (!result) throw new MarketplaceError(409, "We couldn't record your request. Please try again.", "REFERENCE_COLLISION");
  const when = describeRange(start, end, tz);
  const total = naira(priced.basePriceMinor);
  // A blocked contact gets the same quiet success; nothing was stored or sent.
  if (result.blocked) return { reference, when, spaceName: f.space.name, businessName: "", indicativeTotalMinor: priced.basePriceMinor, emailSent: false };

  const base = { reference, renterName: user.fullName, businessName: result.businessName, spaceName: result.spaceName, when };
  const spacity = getSiteEnv().SPACITY_URL;
  const to = [...new Set([result.contactEmail, ...result.ownerEmails].filter((e): e is string => !!e))];
  await Promise.all(to.map((addr) => trySendEmail(newMarketplaceRequestEmail(addr, { ...base, phone: input.phone, email: user.email, total, guests: input.guests, message: input.message, url: `${spacity}/b/${result.businessId}/requests` }))));
  const emailSent = await trySendEmail(requestSentEmail(user.email, { ...base, total, url: `${getSiteEnv().APP_URL}/account` }));
  return { reference, when, spaceName: result.spaceName, businessName: result.businessName, indicativeTotalMinor: priced.basePriceMinor, emailSent };
}

export type RequestStatus = "new" | "converted" | "declined" | "cancelled";
export interface MyRequest {
  id: string;
  reference: string;
  status: RequestStatus;
  spaceId: string;
  spaceName: string;
  spaceType: string;
  businessName: string;
  city: string | null;
  address: string | null;
  startsAt: string;
  endsAt: string;
  when: string;
  past: boolean;
  guestCount: number | null;
  message: string | null;
  quotedTotalMinor: number;
  declineReason: string | null;
  createdAt: string;
  live: boolean;
  bookingStatus: string | null;
  bookingTotalMinor: number | null;
  bookingPaidMinor: number | null;
  contactPhone: string | null;
  contactEmail: string | null;
}

export async function myRequests(user: Renter, opts: { now?: number } = {}): Promise<MyRequest[]> {
  const now = opts.now ?? Date.now();
  const rows = await callFn<(Omit<MyRequest, "when" | "past"> & { timezone: string })[]>("mp_my_requests($1::uuid, 50)", [user.id]);
  return rows.map(({ timezone, ...r }) => ({ ...r, when: describeRange(Date.parse(r.startsAt), Date.parse(r.endsAt), timezone), past: Date.parse(r.endsAt) < now }));
}

export async function cancelRequest(user: Renter, requestId: string): Promise<void> {
  if (!uuidSchema.safeParse(requestId).success) throw new MarketplaceError(404, "We couldn't find that request.", "NOT_FOUND");
  await limit(`cancel:user:${user.id}`, 20, 3600);
  type Out = { reference: string; businessId: string; businessName: string; spaceName: string; timezone: string; startsAt: string; endsAt: string; contactEmail: string | null; ownerEmails: string[]; renterName: string };
  let out: Out;
  try {
    out = await callFn<Out>("mp_cancel_request($1::uuid, $2::uuid)", [user.id, requestId]);
  } catch (e) {
    translate(e);
  }
  const to = [...new Set([out.contactEmail, ...out.ownerEmails].filter((e): e is string => !!e))];
  const when = describeRange(Date.parse(out.startsAt), Date.parse(out.endsAt), out.timezone);
  await Promise.all(to.map((a) => trySendEmail(requestCancelledEmail(a, { reference: out.reference, renterName: out.renterName, businessName: out.businessName, spaceName: out.spaceName, when, url: `${getSiteEnv().SPACITY_URL}/b/${out.businessId}/requests` }))));
}
