const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Lower-case ASCII words joined by hyphens: "Ikoyi Boardroom (2nd floor)" → "ikoyi-boardroom-2nd-floor". */
export function slugify(text: string, max = 60): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
}

/** The one address a space is served from: a readable name, then its id so lookups never depend on the name. */
export function spacePath(id: string, name: string): string {
  const slug = slugify(name);
  return slug ? `/spaces/${slug}-${id}` : `/spaces/${id}`;
}

/** The id at the end of a /spaces/… segment (a bare id or "name-id"), or null. */
export function idFromSegment(segment: string): string | null {
  const m = UUID.exec(segment);
  if (!m) return null;
  const rest = segment.slice(0, m.index);
  if (rest !== "" && !rest.endsWith("-")) return null;
  return m[0].toLowerCase();
}

/** Landing-page segments: types use hyphens in addresses ("meeting-room"), cities are slugified names. */
export const typeSlug = (value: string) => value.replace(/_/g, "-");
export const typeFromSlug = (slug: string) => slug.replace(/-/g, "_");
export const citySlug = (city: string) => slugify(city);
