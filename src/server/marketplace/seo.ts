import { SPACE_TYPES, typeLabel } from "@/lib/format";
import { citySlug, spacePath, typeSlug } from "@/lib/slug";
import type { Facets, SpaceCard, SpaceDetail } from "./service";

const abs = (base: string, path: string) => `${base}${path}`;

export function resolveCity(facets: Facets, slug: string): string | null {
  return facets.cities.find((c) => citySlug(c.city) === slug && citySlug(c.city) !== "")?.city ?? null;
}
export function resolveType(facets: Facets, slug: string): string | null {
  const t = SPACE_TYPES.find((x) => typeSlug(x.value) === slug);
  return t && facets.types.some((f) => f.type === t.value) ? t.value : null;
}

/** Plural headings for landing pages: "Meeting rooms in Lagos". */
const PLURAL: Record<string, string> = {
  meeting_room: "Meeting rooms", boardroom: "Boardrooms", training_room: "Training rooms", event_hall: "Event halls",
  coworking_desk: "Coworking desks", private_office: "Private offices", studio: "Studios", other: "Spaces",
};
export const typePlural = (t: string) => PLURAL[t] ?? "Spaces";

export function landingCopy(kind: "city" | "type", name: string, total: number) {
  const noun = kind === "city" ? "Spaces" : typePlural(name);
  const title = kind === "city" ? `Spaces to rent by the hour in ${name}` : `${noun} to rent by the hour`;
  const heading = kind === "city" ? `Spaces to rent in ${name}` : `${noun} to rent`;
  const description = kind === "city"
    ? `Browse ${total} meeting ${total === 1 ? "space" : "spaces"}, event halls, studios and desks in ${name}. See prices, check real availability and request a booking by the hour.`
    : `Browse ${total} ${total === 1 ? typeLabel(name).toLowerCase() : noun.toLowerCase()} you can book by the hour. See prices, check real availability and send a request straight to the venue.`;
  return { title, heading, description };
}

export function spaceJsonLd(base: string, s: SpaceDetail) {
  const url = abs(base, spacePath(s.id, s.name));
  const address = s.address || s.city || s.state
    ? { "@type": "PostalAddress", ...(s.address ? { streetAddress: s.address } : {}), ...(s.city ? { addressLocality: s.city } : {}), ...(s.state ? { addressRegion: s.state } : {}), addressCountry: "NG" }
    : undefined;
  const place = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${url}#space`,
    name: s.name,
    url,
    description: (s.description || s.shortDescription || undefined)?.slice(0, 500),
    image: s.images.slice(0, 5).map((i) => i.large),
    maximumAttendeeCapacity: s.capacity,
    ...(address ? { address } : {}),
    ...(s.amenities.length ? { amenityFeature: s.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })) } : {}),
    makesOffer: {
      "@type": "Offer",
      url,
      priceCurrency: s.currency || "NGN",
      priceSpecification: { "@type": "UnitPriceSpecification", price: s.hourlyPriceMinor / 100, priceCurrency: s.currency || "NGN", unitCode: "HUR" },
      availability: "https://schema.org/InStock",
      offeredBy: { "@type": "Organization", name: s.business.name },
    },
  };
  const crumbs = breadcrumbs(base, [["Rent Spaces", "/"], ["Spaces", "/spaces"], ...(s.city ? ([[s.city, `/spaces/in/${citySlug(s.city)}`]] as [string, string][]) : []), [s.name, spacePath(s.id, s.name)]]);
  return [place, crumbs];
}

export function breadcrumbs(base: string, items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(base, path) })),
  };
}

export function listJsonLd(base: string, name: string, path: string, rows: SpaceCard[]) {
  return [
    { "@context": "https://schema.org", "@type": "CollectionPage", name, url: abs(base, path) },
    { "@context": "https://schema.org", "@type": "ItemList", itemListElement: rows.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: abs(base, spacePath(s.id, s.name)), name: s.name })) },
  ];
}
