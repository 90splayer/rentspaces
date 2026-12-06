import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { closePool } from "@/server/db";
import { durationChoices, getFacets, getSpace, listSlots, MarketplaceError, searchSpaces } from "@/server/marketplace/service";
import { parseSearch, toQuery } from "@/server/marketplace/params";
import { book, makeBusiness, makeSpace, owner, q, reset } from "./helpers";

beforeEach(reset);
afterAll(async () => {
  await closePool();
  await owner.end();
});

// 2099-01-04 is a Sunday; "now" is the Friday before, 08:00 Lagos (07:00 UTC), so the whole of Monday 2099-01-05 is bookable.
const NOW = Date.UTC(2099, 0, 2, 7);
const MONDAY = "2099-01-05";
const search = (o: Partial<ReturnType<typeof parseSearch>> = {}) => searchSpaces({ ...parseSearch({}), ...o });
const fail = async (p: Promise<unknown>) => {
  try {
    await p;
  } catch (e) {
    return e as MarketplaceError;
  }
  throw new Error("expected failure");
};

describe("search params", () => {
  it("reads the address bar safely and round-trips", () => {
    expect(parseSearch({})).toEqual({ q: "", city: "", type: "", capacity: null, maxPriceNaira: null, sort: "newest", page: 1 });
    const p = parseSearch({ q: "  board  ", city: "Lagos", type: "boardroom", capacity: "10", max: "50000", sort: "price_asc", page: "3" });
    expect(p).toEqual({ q: "board", city: "Lagos", type: "boardroom", capacity: 10, maxPriceNaira: 50000, sort: "price_asc", page: 3 });
    expect(toQuery(p)).toBe("?q=board&city=Lagos&type=boardroom&capacity=10&max=50000&sort=price_asc&page=3");
    expect(toQuery({})).toBe("");
  });
  it("ignores nonsense instead of failing", () => {
    expect(parseSearch({ type: "castle", capacity: "-4", max: "abc", sort: "random", page: "0" })).toMatchObject({ type: "", capacity: null, maxPriceNaira: null, sort: "newest", page: 1 });
    expect(parseSearch({ q: ["a", "b"], capacity: ["5"] })).toMatchObject({ q: "a", capacity: 5 });
    expect(parseSearch({ q: "x".repeat(500) }).q).toHaveLength(80);
  });
});

describe("search and detail", () => {
  it("lists only approved spaces, with prices in kobo and ready-to-use image links", async () => {
    const b = await makeBusiness();
    await makeSpace(b, { name: "Live Room", hourly: 1_500_000 });
    await makeSpace(b, { name: "Waiting", published: false });
    const r = await search();
    expect(r).toMatchObject({ total: 1, pages: 1 });
    expect(r.rows[0]).toMatchObject({ name: "Live Room", hourlyPriceMinor: 1_500_000, city: "Lagos" });
    expect(r.rows[0]!.images[0]).toMatch(/^https:\/\/res\.cloudinary\.com\/testcloud\/image\/upload\/.+\/spacity\//);
    expect((await getFacets()).total).toBe(1);
  });

  it("pages results twelve at a time", async () => {
    const b = await makeBusiness();
    for (let i = 0; i < 14; i++) await makeSpace(b, { name: `Room ${i}` });
    const p1 = await search();
    const p2 = await search({ page: 2 });
    expect([p1.rows.length, p2.rows.length, p1.pages]).toEqual([12, 2, 2]);
    expect(new Set([...p1.rows, ...p2.rows].map((r) => r.id)).size).toBe(14);
  });

  it("returns full detail for a live space and nothing for anything else, without leaking the venue's contacts", async () => {
    const b = await makeBusiness();
    const id = await makeSpace(b, { name: "Detail Room" });
    const d = (await getSpace(id, { now: NOW }))!;
    expect(d).toMatchObject({ name: "Detail Room", timezone: "Africa/Lagos", today: "2099-01-02", durations: expect.any(Array) });
    expect(d.weekly).toHaveLength(7);
    expect(d.images[0]!.large).toContain("c_limit");
    expect(JSON.stringify(d)).not.toMatch(/secret@venue|\+2348000000000/);
    const hidden = await makeSpace(b, { published: false });
    expect(await getSpace(hidden)).toBeNull();
    expect(await getSpace("not-a-uuid")).toBeNull();
    expect(await getSpace("00000000-0000-4000-8000-000000000000")).toBeNull();
    await q("UPDATE businesses SET status = 'suspended' WHERE id = $1", [b]);
    expect(await getSpace(id)).toBeNull();
  });

  it("offers sensible lengths", () => {
    expect(durationChoices({ minimumDurationMinutes: 60, maximumDurationMinutes: 240, bookingIncrementMinutes: 60, priceOptions: [] })).toEqual([60, 120, 180, 240]);
    expect(durationChoices({ minimumDurationMinutes: 30, maximumDurationMinutes: null, bookingIncrementMinutes: 30, priceOptions: [{ label: "Half day", durationMinutes: 270, priceMinor: 1 }] }).slice(0, 3)).toEqual([30, 60, 120]);
  });
});

describe("free times", () => {
  it("lists start times inside opening hours and prices the stay", async () => {
    const b = await makeBusiness();
    const id = await makeSpace(b, { hourly: 2_000_000 });
    const r = await listSlots(id, { date: MONDAY, durationMinutes: 120 }, { now: NOW });
    expect(r).toMatchObject({ date: MONDAY, timezone: "Africa/Lagos", durationMinutes: 120, priceMinor: 4_000_000, message: null });
    expect(r.slots[0]).toEqual({ start: "09:00", endLabel: "11:00" });
    expect(r.slots.at(-1)).toEqual({ start: "16:00", endLabel: "18:00" });
    expect(r.slots).toHaveLength(8);
  });

  it("removes time that is already taken, without saying who has it", async () => {
    const b = await makeBusiness();
    const id = await makeSpace(b);
    await book(b, id, new Date(Date.UTC(2099, 0, 5, 9)), new Date(Date.UTC(2099, 0, 5, 11))); // 10:00-12:00 Lagos
    const r = await listSlots(id, { date: MONDAY, durationMinutes: 60 }, { now: NOW });
    expect(r.slots.map((s) => s.start)).toEqual(["09:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"]);
    expect(JSON.stringify(r)).not.toMatch(/Private Person|BK-/);
    await q("UPDATE bookings SET status = 'cancelled'");
    expect((await listSlots(id, { date: MONDAY, durationMinutes: 60 }, { now: NOW })).slots).toHaveLength(9);
  });

  it("keeps the same notice and horizon limits as the venue's own page", async () => {
    const b = await makeBusiness();
    const id = await makeSpace(b);
    const soon = Date.UTC(2099, 0, 5, 7); // Monday 08:00 Lagos: nothing before 10:00
    expect((await listSlots(id, { date: MONDAY, durationMinutes: 60 }, { now: soon })).slots[0]!.start).toBe("10:00");
    expect((await listSlots(id, { date: "2099-01-01", durationMinutes: 60 }, { now: NOW })).message).toBe("That date has passed.");
    expect((await listSlots(id, { date: "2100-06-01", durationMinutes: 60 }, { now: NOW })).message).toMatch(/up to 120 days/);
    expect((await listSlots(id, { date: MONDAY, durationMinutes: 45 }, { now: NOW })).message).toMatch(/can't be booked for that length/);
    expect((await listSlots(id, { date: MONDAY, durationMinutes: 15 }, { now: NOW })).slots).toEqual([]);
  });

  it("says so on a closed day and refuses spaces that are not live", async () => {
    const b = await makeBusiness();
    const id = await makeSpace(b, { hours: false });
    const r = await listSlots(id, { date: MONDAY, durationMinutes: 60 }, { now: NOW });
    expect(r.slots).toEqual([]);
    expect(r.message).toMatch(/No times are free/);
    const hidden = await makeSpace(b, { published: false });
    expect((await fail(listSlots(hidden, { date: MONDAY, durationMinutes: 60 }, { now: NOW }))).status).toBe(404);
    expect((await fail(listSlots("nope", { date: MONDAY, durationMinutes: 60 }))).status).toBe(404);
    expect((await fail(listSlots(id, { date: "2099-02-31", durationMinutes: 60 }))).status).toBe(422);
  });

  it("uses the venue's time zone", async () => {
    const b = await makeBusiness({ timezone: "Africa/Accra" }); // UTC+0
    const id = await makeSpace(b);
    const r = await listSlots(id, { date: MONDAY, durationMinutes: 60 }, { now: NOW });
    expect(r.timezone).toBe("Africa/Accra");
    expect(r.slots[0]!.start).toBe("09:00");
  });
});
