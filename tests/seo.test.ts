import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { closePool } from "@/server/db";
import { getFacets, getSpace, listSpaceIds } from "@/server/marketplace/service";
import { breadcrumbs, landingCopy, resolveCity, resolveType, spaceJsonLd } from "@/server/marketplace/seo";
import { citySlug, idFromSegment, slugify, spacePath, typeFromSlug, typeSlug } from "@/lib/slug";
import { JsonLd } from "@/components/JsonLd";
import sitemap from "@/app/sitemap";
import { makeBusiness, makeSpace, owner, q, reset } from "./helpers";

beforeEach(reset);
afterAll(async () => {
  await closePool();
  await owner.end();
});

const ID = "3f2b8c1e-9d4a-4e6b-8a7c-1b2c3d4e5f60";

describe("slugs and addresses", () => {
  it("makes plain, safe words from names", () => {
    expect(slugify("Ikoyi Boardroom (2nd floor)")).toBe("ikoyi-boardroom-2nd-floor");
    expect(slugify("Café Ọlá & Sons")).toBe("cafe-ola-and-sons");
    expect(slugify("  ---  ")).toBe("");
    expect(slugify("x".repeat(200)).length).toBeLessThanOrEqual(60);
    expect(slugify("../../etc/passwd")).toBe("etc-passwd");
  });

  it("builds one canonical path and reads the id back from any form of it", () => {
    expect(spacePath(ID, "Ikoyi Boardroom")).toBe(`/spaces/ikoyi-boardroom-${ID}`);
    expect(spacePath(ID, "!!!")).toBe(`/spaces/${ID}`);
    expect(idFromSegment(`ikoyi-boardroom-${ID}`)).toBe(ID);
    expect(idFromSegment(ID)).toBe(ID);
    expect(idFromSegment(ID.toUpperCase())).toBe(ID);
    expect(idFromSegment(`old-name-${ID}`)).toBe(ID); // stale names still resolve, then redirect
    expect(idFromSegment(`name${ID}`)).toBeNull(); // no hyphen before the id
    expect(idFromSegment("ikoyi-boardroom")).toBeNull();
    expect(idFromSegment(`${ID}-extra`)).toBeNull();
    expect(idFromSegment("")).toBeNull();
  });

  it("maps types and cities to short addresses and back", () => {
    expect(typeSlug("meeting_room")).toBe("meeting-room");
    expect(typeFromSlug("meeting-room")).toBe("meeting_room");
    expect(citySlug("Victoria Island")).toBe("victoria-island");
  });
});

describe("landing pages and structured data", () => {
  it("only resolves cities and types that have live spaces", async () => {
    const b = await makeBusiness({ city: "Victoria Island" });
    await makeSpace(b, { name: "Live" });
    await makeSpace(b, { name: "Hidden", published: false });
    const f = await getFacets();
    expect(resolveCity(f, "victoria-island")).toBe("Victoria Island");
    expect(resolveCity(f, "abuja")).toBeNull();
    expect(resolveCity(f, "")).toBeNull();
    expect(resolveType(f, "meeting-room")).toBe("meeting_room");
    expect(resolveType(f, "boardroom")).toBeNull(); // a real type, but nothing live
    expect(resolveType(f, "nonsense")).toBeNull();
  });

  it("writes titles and descriptions from real counts", () => {
    expect(landingCopy("city", "Lagos", 3)).toMatchObject({ heading: "Spaces to rent in Lagos", title: "Spaces to rent by the hour in Lagos" });
    expect(landingCopy("city", "Lagos", 1).description).toContain("1 meeting space");
    expect(landingCopy("type", "meeting_room", 4)).toMatchObject({ heading: "Meeting rooms to rent" });
    expect(landingCopy("type", "event_hall", 1).description).toMatch(/1 event hall /);
  });

  it("describes a space with price in naira per hour and no invented ratings", async () => {
    const b = await makeBusiness();
    const id = await makeSpace(b, { name: "Ikoyi <Boardroom>", hourly: 1_575_000 });
    const s = (await getSpace(id))!;
    const [place, crumbs] = spaceJsonLd("https://rentspaces.test", s) as Record<string, any>[]; // eslint-disable-line @typescript-eslint/no-explicit-any
    expect(place).toMatchObject({ "@type": "Place", name: "Ikoyi <Boardroom>", maximumAttendeeCapacity: 10, url: `https://rentspaces.test/spaces/ikoyi-boardroom-${id}` });
    expect(place.makesOffer.priceSpecification).toMatchObject({ price: 15750, priceCurrency: "NGN", unitCode: "HUR" });
    expect(JSON.stringify(place)).not.toMatch(/aggregateRating|review/i);
    expect(JSON.stringify(place)).not.toContain("secret@venue.test"); // venue contacts never reach the page
    expect(crumbs.itemListElement.map((i: { position: number }) => i.position)).toEqual([1, 2, 3, 4]);
  });

  it("can't be broken out of its script tag by page text", () => {
    const html = renderToStaticMarkup(createElement(JsonLd, { data: breadcrumbs("https://x.test", [["</script><script>alert(1)</script>", "/a"]]) }));
    expect(html.match(/<script/g)).toHaveLength(1);
    expect(html).toContain("\\u003c/script");
    expect(JSON.parse(html.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "")).itemListElement[0].name).toBe("</script><script>alert(1)</script>");
  });
});

describe("sitemap", () => {
  it("lists readable space addresses and landing pages that have live spaces, and nothing hidden", async () => {
    const b = await makeBusiness({ city: "Lagos" });
    const live = await makeSpace(b, { name: "Marina Hall" });
    const hidden = await makeSpace(b, { name: "Draft Room", published: false });
    const ids = await listSpaceIds();
    expect(ids).toEqual([expect.objectContaining({ id: live, name: "Marina Hall" })]);
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain(`https://rentspaces.test/spaces/marina-hall-${live}`);
    expect(urls).toContain("https://rentspaces.test/spaces/in/lagos");
    expect(urls).toContain("https://rentspaces.test/spaces/type/meeting-room");
    expect(urls.join("\n")).not.toContain(hidden);
    expect(urls.filter((u) => u.endsWith(live))).toHaveLength(1); // no bare-id duplicate
    await q("UPDATE spaces SET publication_status = 'suspended' WHERE id = $1", [live]);
    const after = (await sitemap()).map((e) => e.url);
    expect(after.some((u) => u.includes("/spaces/in/") || u.includes("/spaces/type/"))).toBe(false);
  });
});
