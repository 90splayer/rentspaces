import type { Metadata } from "next";
import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { SpaceCardView } from "@/components/SpaceCard";
import { getFacets, searchSpaces } from "@/server/marketplace/service";
import { parseSearch, toQuery } from "@/server/marketplace/params";
import { naira, typeLabel } from "@/lib/format";
import { citySlug, typeSlug } from "@/lib/slug";
import { typePlural } from "@/server/marketplace/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  const p = parseSearch(await searchParams);
  const filtered = !!(p.q || p.city || p.type || p.capacity || p.maxPriceNaira || p.sort !== "newest");
  const description = "Browse meeting rooms, boardrooms, event halls, studios and desks you can book by the hour.";
  // Filtered views are for people, not search engines: they'd create endless near-duplicates. Plain pages stay indexable.
  if (filtered) return { title: "Browse spaces", description, alternates: { canonical: "/spaces" }, robots: { index: false, follow: true } };
  return { title: "Browse spaces", description, alternates: { canonical: p.page > 1 ? `/spaces?page=${p.page}` : "/spaces" } };
}

export default async function SpacesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = parseSearch(await searchParams);
  const [facets, result] = await Promise.all([getFacets(), searchSpaces(params)]);
  const active = [
    params.q && `“${params.q}”`,
    params.type && typeLabel(params.type),
    params.city,
    params.capacity && `${params.capacity}+ people`,
    params.maxPriceNaira && `up to ${naira(params.maxPriceNaira * 100)}/hour`,
  ].filter(Boolean) as string[];
  const page = Math.min(params.page, result.pages);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-brand-800">Browse spaces</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-[18rem_1fr]">
        <aside aria-label="Filters" className="h-fit rounded-2xl border border-line bg-white lg:sticky lg:top-24">
          <details className="group p-5 lg:hidden" open={false}>
            <summary className="cursor-pointer list-none text-sm font-semibold text-brand-800">Filters{active.length > 0 && <span className="ml-2 rounded-full bg-accent-100 px-2 py-0.5 text-xs text-accent-700">{active.length}</span>}<span aria-hidden className="float-right text-muted group-open:rotate-180">⌄</span></summary>
            <div className="mt-4"><SearchForm facets={facets} values={params} variant="filters" idp="m" /></div>
          </details>
          <div className="hidden p-5 lg:block"><SearchForm facets={facets} values={params} variant="filters" idp="d" /></div>
          {active.length > 0 && <Link href="/spaces" className="block px-5 pb-4 text-center text-sm font-medium text-accent-700 hover:underline">Clear all filters</Link>}
        </aside>
        <section aria-live="polite">
          <p className="text-sm text-muted">
            <span className="font-semibold text-brand-800">{result.total}</span> {result.total === 1 ? "space" : "spaces"}
            {active.length > 0 && <> for {active.join(" · ")}</>}
          </p>
          {result.rows.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-brand-200 bg-white p-10 text-center">
              <p className="text-lg font-semibold text-brand-800">{facets.total === 0 ? "No spaces are listed yet." : "Nothing matches those filters."}</p>
              <p className="mt-1 text-sm text-muted">{facets.total === 0 ? "New venues are being approved. Check back soon." : "Try a bigger budget, fewer people, or a different area."}</p>
              {active.length > 0 && <Link href="/spaces" className="mt-4 inline-block rounded-lg bg-brand-800 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Clear filters</Link>}
            </div>
          ) : (
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {result.rows.map((s, i) => <li key={s.id} className="contents"><SpaceCardView s={s} priority={i < 3} /></li>)}
            </ul>
          )}
          {active.length === 0 && (facets.cities.length > 0 || facets.types.length > 0) && (
            <div className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              {facets.cities.some((c) => citySlug(c.city)) && (
                <section aria-label="Browse by area"><h2 className="text-sm font-semibold text-brand-800">Browse by area</h2><ul className="mt-2 flex flex-wrap gap-2">{facets.cities.filter((c) => citySlug(c.city)).map((c) => <li key={c.city}><Link href={`/spaces/in/${citySlug(c.city)}`} className="inline-block rounded-full border border-line bg-white px-3 py-1 text-sm hover:border-brand-500">{c.city} <span className="text-muted">{c.count}</span></Link></li>)}</ul></section>
              )}
              {facets.types.length > 0 && (
                <section aria-label="Browse by type"><h2 className="text-sm font-semibold text-brand-800">Browse by type</h2><ul className="mt-2 flex flex-wrap gap-2">{facets.types.map((t) => <li key={t.type}><Link href={`/spaces/type/${typeSlug(t.type)}`} className="inline-block rounded-full border border-line bg-white px-3 py-1 text-sm hover:border-brand-500">{typePlural(t.type)} <span className="text-muted">{t.count}</span></Link></li>)}</ul></section>
              )}
            </div>
          )}
          {result.pages > 1 && (
            <nav aria-label="Pages" className="mt-8 flex items-center justify-between text-sm">
              {page > 1 ? <Link rel="prev" href={`/spaces${toQuery({ ...params, page: page - 1 })}`} className="rounded-lg border border-line bg-white px-4 py-2 font-medium hover:bg-brand-50">← Previous</Link> : <span />}
              <span className="text-muted">Page {page} of {result.pages}</span>
              {page < result.pages ? <Link rel="next" href={`/spaces${toQuery({ ...params, page: page + 1 })}`} className="rounded-lg border border-line bg-white px-4 py-2 font-medium hover:bg-brand-50">Next →</Link> : <span />}
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
