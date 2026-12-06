import { SPACE_TYPES } from "@/lib/format";
import type { Facets } from "@/server/marketplace/service";
import type { SearchParams } from "@/server/marketplace/params";

const field = "mt-1 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent-500";
const label = "block text-xs font-semibold uppercase tracking-wide text-brand-500";

/** A plain GET form: the address bar is the single source of truth, so every search can be shared and bookmarked. */
export function SearchForm({ facets, values, variant, idp = variant }: { facets: Facets; values: Partial<SearchParams>; variant: "hero" | "filters"; idp?: string }) {
  const hero = variant === "hero";
  return (
    <form action="/spaces" method="get" role="search" aria-label="Search spaces" className={hero ? "grid gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-brand-900/10 sm:grid-cols-2 lg:grid-cols-[2fr_1.2fr_1.2fr_auto] lg:items-end" : "space-y-4"}>
      <div>
        <label htmlFor={`${idp}-q`} className={label}>What are you looking for?</label>
        <input id={`${idp}-q`} name="q" defaultValue={values.q ?? ""} maxLength={80} placeholder="Boardroom, projector, Yaba…" className={field} />
      </div>
      <div>
        <label htmlFor={`${idp}-city`} className={label}>Where</label>
        <select id={`${idp}-city`} name="city" defaultValue={values.city ?? ""} className={field}>
          <option value="">Anywhere</option>
          {facets.cities.map((c) => <option key={c.city} value={c.city}>{c.city} ({c.count})</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={`${idp}-type`} className={label}>Type of space</label>
        <select id={`${idp}-type`} name="type" defaultValue={values.type ?? ""} className={field}>
          <option value="">Any type</option>
          {SPACE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>
      {!hero && (
        <>
          <div>
            <label htmlFor={`${idp}-capacity`} className={label}>People (at least)</label>
            <input id={`${idp}-capacity`} name="capacity" type="number" min={1} max={5000} inputMode="numeric" defaultValue={values.capacity ?? ""} placeholder="e.g. 10" className={field} />
          </div>
          <div>
            <label htmlFor={`${idp}-max`} className={label}>Max price per hour (₦)</label>
            <input id={`${idp}-max`} name="max" type="number" min={1} inputMode="numeric" defaultValue={values.maxPriceNaira ?? ""} placeholder="e.g. 50000" className={field} />
          </div>
          <div>
            <label htmlFor={`${idp}-sort`} className={label}>Sort by</label>
            <select id={`${idp}-sort`} name="sort" defaultValue={values.sort ?? "newest"} className={field}>
              <option value="newest">Newest</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="capacity_desc">Biggest first</option>
            </select>
          </div>
        </>
      )}
      <button type="submit" className="rounded-lg bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-700 focus-visible:outline-offset-4">Search</button>
    </form>
  );
}
