import { z } from "zod";
import { SPACE_TYPES } from "@/lib/format";

export const PAGE_SIZE = 12;
export const SORTS = ["newest", "price_asc", "price_desc", "capacity_desc"] as const;
export type Sort = (typeof SORTS)[number];

export interface SearchParams {
  q: string;
  city: string;
  type: string;
  capacity: number | null;
  maxPriceNaira: number | null;
  sort: Sort;
  page: number;
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const intOrNull = (v: string, max: number) => {
  const n = Number(v);
  return v.trim() !== "" && Number.isInteger(n) && n > 0 && n <= max ? n : null;
};

/** Reads whatever is in the address bar into safe, typed search settings. Anything odd is quietly ignored. */
export function parseSearch(raw: Record<string, string | string[] | undefined>): SearchParams {
  const type = first(raw.type);
  const sort = first(raw.sort);
  return {
    q: first(raw.q).trim().slice(0, 80),
    city: first(raw.city).trim().slice(0, 60),
    type: SPACE_TYPES.some((t) => t.value === type) ? type : "",
    capacity: intOrNull(first(raw.capacity), 5000),
    maxPriceNaira: intOrNull(first(raw.max), 21_000_000),
    sort: (SORTS as readonly string[]).includes(sort) ? (sort as Sort) : "newest",
    page: intOrNull(first(raw.page), 500) ?? 1,
  };
}

/** The same settings as a query string, for links. Defaults are left out so addresses stay short. */
export function toQuery(p: Partial<SearchParams>): string {
  const u = new URLSearchParams();
  if (p.q) u.set("q", p.q);
  if (p.city) u.set("city", p.city);
  if (p.type) u.set("type", p.type);
  if (p.capacity) u.set("capacity", String(p.capacity));
  if (p.maxPriceNaira) u.set("max", String(p.maxPriceNaira));
  if (p.sort && p.sort !== "newest") u.set("sort", p.sort);
  if (p.page && p.page > 1) u.set("page", String(p.page));
  const s = u.toString();
  return s ? `?${s}` : "";
}

export const slotQuery = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  duration: z.coerce.number().int().min(15).max(24 * 60),
});
export const uuidSchema = z.string().uuid();
