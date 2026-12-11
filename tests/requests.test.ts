import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { closePool } from "@/server/db";
import { cancelRequest, myRequests, sendRequest, type RequestStatus } from "@/server/marketplace/requests";
import { MarketplaceError } from "@/server/marketplace/service";
import type { Renter } from "@/server/auth/session";
import { testOutbox } from "@/server/email";
import { describeStatus } from "@/lib/request-status";
import { book, makeBusiness, makeSpace, owner, q, reset } from "./helpers";

beforeEach(async () => {
  await reset();
  testOutbox.clear();
});
afterAll(async () => {
  await closePool();
  await owner.end();
});

// "Now" is Friday 2 Jan 2099, 08:00 Lagos; the venue is open 09:00-18:00 every day.
const NOW = Date.UTC(2099, 0, 2, 7);
const MONDAY = "2099-01-05";
let n = 0;

async function renter(over: { verified?: boolean } = {}): Promise<Renter> {
  const email = `renter${++n}@example.com`;
  const [u] = await q<{ id: string }>("INSERT INTO users (email, full_name, password_hash, email_verified_at) VALUES ($1, 'Ngozi Eze', 'x', $2) RETURNING id", [email, over.verified === false ? null : new Date()]);
  return { id: u!.id, email, fullName: "Ngozi Eze", phone: null };
}
const ask = (u: Renter, spaceId: string, o: Record<string, unknown> = {}) => sendRequest(u, { spaceId, date: MONDAY, startTime: "14:00", durationMinutes: 60, phone: "0803 123 4567", guests: "4", message: "Team workshop", ...o }, { now: NOW });
const fail = async (p: Promise<unknown>) => {
  try {
    await p;
  } catch (e) {
    return e as MarketplaceError;
  }
  throw new Error("expected failure");
};

describe("sending a request", () => {
  it("stores it for the venue and emails both sides", async () => {
    const b = await makeBusiness();
    const s = await makeSpace(b, { name: "Boardroom One", hourly: 2_000_000 });
    const u = await renter();
    const r = await ask(u, s);
    expect(r).toMatchObject({ spaceName: "Boardroom One", indicativeTotalMinor: 2_000_000, emailSent: true });
    expect(r.reference).toMatch(/^RQ-[A-Z0-9]{8}$/);
    expect(r.when).toMatch(/Mon 5 Jan, 14:00–15:00/);

    const [row] = await q<Record<string, unknown>>("SELECT * FROM booking_requests");
    expect(row).toMatchObject({ origin: "marketplace", status: "new", renter_id: u.id, business_id: b, space_id: s, customer_name: "Ngozi Eze", customer_email: u.email, customer_phone: "0803 123 4567", phone_key: "2348031234567", guest_count: 4, message: "Team workshop", quoted_total_minor: 2_000_000, timezone: "Africa/Lagos" });
    expect((row!.starts_at as Date).toISOString()).toBe("2099-01-05T13:00:00.000Z");

    const mail = testOutbox.all();
    const toVenue = mail.filter((m) => /New Rent Spaces request/.test(m.subject));
    expect(toVenue.length).toBeGreaterThanOrEqual(1);
    expect(toVenue[0]!.text).toContain(`https://spacity.test/b/${b}/requests`);
    expect(toVenue[0]!.text).toContain("Team workshop");
    const toRenter = mail.find((m) => m.to === u.email)!;
    expect(toRenter.subject).toContain(r.reference);
    expect(toRenter.text).toMatch(/Nothing is reserved yet/);
  });

  it("works out the price from the venue's own price options", async () => {
    const b = await makeBusiness();
    const s = await makeSpace(b, { hourly: 2_000_000 });
    expect((await ask(await renter(), s, { durationMinutes: 120 })).indicativeTotalMinor).toBe(4_000_000);
  });

  it("checks the time against the venue's calendar, notice and horizon", async () => {
    const b = await makeBusiness();
    const s = await makeSpace(b);
    const u = await renter();
    expect(await fail(ask(u, s, { startTime: "20:00" }))).toMatchObject({ code: "SLOT_UNAVAILABLE", status: 409 }); // closed
    await book(b, s, new Date(Date.UTC(2099, 0, 5, 12)), new Date(Date.UTC(2099, 0, 5, 14))); // 13:00-15:00 Lagos taken
    expect(await fail(ask(u, s))).toMatchObject({ code: "SLOT_UNAVAILABLE" });
    expect(await fail(sendRequest(u, { spaceId: s, date: "2099-01-02", startTime: "08:30", durationMinutes: 60, phone: "08031234567" }, { now: NOW }))).toMatchObject({ code: "TOO_SOON" });
    expect(await fail(sendRequest(u, { spaceId: s, date: "2099-12-01", startTime: "10:00", durationMinutes: 60, phone: "08031234567" }, { now: NOW }))).toMatchObject({ code: "TOO_FAR" });
    expect(await fail(ask(u, s, { durationMinutes: 45 }))).toMatchObject({ status: 409 });
    expect(await q("SELECT 1 FROM booking_requests")).toHaveLength(0);
  });

  it("checks the details, field by field", async () => {
    const b = await makeBusiness();
    const s = await makeSpace(b, { capacity: 6 });
    const u = await renter();
    expect((await fail(ask(u, s, { phone: "12" }))).fieldErrors).toHaveProperty("phone");
    expect((await fail(ask(u, s, { guests: "7" }))).fieldErrors).toHaveProperty("guests");
    expect((await fail(ask(u, s, { guests: "0" }))).fieldErrors).toHaveProperty("guests");
    expect((await fail(ask(u, s, { message: "x".repeat(1001) }))).fieldErrors).toHaveProperty("message");
    expect(await fail(ask(u, s, { date: "2099-02-31" }))).toMatchObject({ status: 422 });
    await expect(ask(u, s, { guests: "", message: "" })).resolves.toBeTruthy(); // both optional
  });

  it("refuses unconfirmed people, spaces that are not live, and a second overlapping request", async () => {
    const b = await makeBusiness();
    const live = await makeSpace(b);
    const hidden = await makeSpace(b, { published: false });
    expect(await fail(ask(await renter({ verified: false }), live))).toMatchObject({ code: "NOT_ALLOWED", status: 403 });
    const u = await renter();
    expect(await fail(ask(u, hidden))).toMatchObject({ code: "SPACE_CLOSED", status: 404 });
    expect(await fail(ask(u, "not-a-uuid"))).toMatchObject({ status: 422 });
    await ask(u, live);
    expect(await fail(ask(u, live, { startTime: "13:00", durationMinutes: 120 }))).toMatchObject({ code: "DUPLICATE" });
    await q("UPDATE businesses SET status = 'suspended'");
    expect(await fail(ask(await renter(), live))).toMatchObject({ code: "SPACE_CLOSED" });
  });

  it("limits how fast one person can send requests", async () => {
    const b = await makeBusiness();
    const s = await makeSpace(b);
    const u = await renter();
    for (let i = 0; i < 10; i++) await fail(ask(u, s, { startTime: "20:00" })); // each attempt counts, even when the time is closed
    expect(await fail(ask(u, s))).toMatchObject({ code: "RATE_LIMITED" });
  });
});

describe("my requests and cancelling", () => {
  it("shows only my own, in plain words, and lets me cancel a waiting one once", async () => {
    const b = await makeBusiness();
    await q("UPDATE businesses SET name = 'Yaba Hub', contact_email = 'hub@example.com'");
    const s = await makeSpace(b, { name: "Boardroom One" });
    const mine = await renter();
    const other = await renter();
    const r = await ask(mine, s);
    await ask(other, s, { startTime: "16:00" });

    const list = await myRequests(mine, { now: NOW });
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ reference: r.reference, status: "new", spaceName: "Boardroom One", businessName: "Yaba Hub", past: false, live: true, contactEmail: null });
    expect(describeStatus(list[0]!)).toMatchObject({ label: "Waiting for the venue", active: true });

    testOutbox.clear();
    await cancelRequest(mine, list[0]!.id);
    const cancelled = testOutbox.all().find((m) => /cancelled/.test(m.subject))!;
    expect(cancelled.to).toBe("hub@example.com");
    expect((await myRequests(mine, { now: NOW }))[0]).toMatchObject({ status: "cancelled" });
    expect(describeStatus({ status: "cancelled", bookingStatus: null, past: false }).active).toBe(false);
    expect(await fail(cancelRequest(mine, list[0]!.id))).toMatchObject({ code: "NOT_OPEN" });
    await expect(ask(mine, s)).resolves.toBeTruthy(); // the time is free to ask for again
  });

  it("won't cancel anyone else's request, or an unknown one", async () => {
    const b = await makeBusiness();
    const s = await makeSpace(b);
    const a = await renter();
    await ask(a, s);
    const [{ id }] = (await q<{ id: string }>("SELECT id FROM booking_requests")) as [{ id: string }];
    expect(await fail(cancelRequest(await renter(), id))).toMatchObject({ code: "NOT_FOUND", status: 404 });
    expect(await fail(cancelRequest(a, "00000000-0000-4000-8000-000000000000"))).toMatchObject({ code: "NOT_FOUND" });
    expect(await fail(cancelRequest(a, "nope"))).toMatchObject({ code: "NOT_FOUND" });
    expect((await q<{ status: string }>("SELECT status FROM booking_requests"))[0]!.status).toBe("new");
  });

  it("describes every state a request can be in", () => {
    const d = (status: RequestStatus, bookingStatus: string | null, past = false) => describeStatus({ status, bookingStatus, past }).label;
    expect(d("new", null, true)).toBe("Time has passed");
    expect(d("declined", null)).toBe("Declined by the venue");
    expect(d("converted", "confirmed")).toBe("Confirmed");
    expect(d("converted", "confirmed", true)).toBe("Completed");
    expect(d("converted", "pending")).toBe("Accepted, being arranged");
    expect(d("converted", "held")).toBe("Held for you");
    expect(d("converted", "cancelled")).toBe("Cancelled by the venue");
    expect(d("converted", "no_show")).toBe("Marked as no-show");
  });
});
