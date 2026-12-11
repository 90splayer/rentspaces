import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SpaceCardView } from "@/components/SpaceCard";
import { typeLabel } from "@/lib/format";
import { citySlug, typeSlug } from "@/lib/slug";
import { getSiteEnv } from "@/server/env";
import { searchSpaces, type Facets } from "@/server/marketplace/service";
import { breadcrumbs, landingCopy, listJsonLd, typePlural } from "@/server/marketplace/seo";

/** A crawlable page for one city or one kind of space, with real listings, a short intro and links to its neighbours. */
export async function Landing({ kind, name, path, facets, page }: { kind: "city" | "type"; name: string; path: string; facets: Facets; page: number }) {
  const result = await searchSpaces({ q: "", city: kind === "city" ? name : "", type: kind === "type" ? name : "", capacity: null, maxPriceNaira: null, sort: "newest", page });
  const total = kind === "city" ? facets.cities.find((c) => c.city === name)?.count ?? result.total : facets.types.find((t) => t.type === name)?.count ?? result.total;
  const copy = landingCopy(kind, name, total);
  const base = getSiteEnv().APP_URL;
  const cur = Math.min(page, result.pages);
  const prices = result.rows.map((s) => s.hourlyPriceMinor);
  const from = prices.length ? Math.min(...prices) : null;
  const pageHref = (p: number) => `${path}${p > 1 ? `?page=${p}` : ""}`;
  const others = kind === "city"
    ? facets.types.map((t) => ({ href: `/spaces/type/${typeSlug(t.type)}`, label: typePlural(t.type), n: t.count }))
    : facets.cities.filter((c) => citySlug(c.city)).map((c) => ({ href: `/spaces/in/${citySlug(c.city)}`, label: c.city, n: c.count }));
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <JsonLd data={[...listJsonLd(base, copy.heading, path, result.rows), breadcrumbs(base, [["Rent Spaces", "/"], ["Spaces", "/spaces"], [copy.heading, path]])]} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link href="/spaces" className="hover:text-brand-800 hover:underline">All spaces</Link> <span aria-hidden>/</span> <span>{kind === "city" ? name : typePlural(name)}</span></nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-brand-800 sm:text-4xl">{copy.heading}</h1>
      <p className="mt-3 max-w-2xl text-brand-600">
        {kind === "city"
          ? `${total} ${total === 1 ? "space" : "spaces"} in ${name} you can book by the hour: meeting rooms, event halls, studios and desks.`
          : `${total} ${total === 1 ? typeLabel(name).toLowerCase() : typePlural(name).toLowerCase()} you can book by the hour, listed by the venues that run them.`}
        {from !== null && <> Prices start from ₦{(from / 100).toLocaleString("en-NG")} an hour.</>} Check the live calendar, send a request, and pay the venue directly.
      </p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {result.rows.map((s, i) => <li key={s.id} className="contents"><SpaceCardView s={s} priority={i < 3} /></li>)}
      </ul>
      {result.pages > 1 && (
        <nav aria-label="Pages" className="mt-8 flex items-center justify-between text-sm">
          {cur > 1 ? <Link rel="prev" href={pageHref(cur - 1)} className="rounded-lg border border-line bg-white px-4 py-2 font-medium hover:bg-brand-50">← Previous</Link> : <span />}
          <span className="text-muted">Page {cur} of {result.pages}</span>
          {cur < result.pages ? <Link rel="next" href={pageHref(cur + 1)} className="rounded-lg border border-line bg-white px-4 py-2 font-medium hover:bg-brand-50">Next →</Link> : <span />}
        </nav>
      )}
      {others.length > 0 && (
        <section className="mt-10 border-t border-line pt-6" aria-label={kind === "city" ? "Browse by type" : "Browse by area"}>
          <h2 className="text-lg font-semibold text-brand-800">{kind === "city" ? "Browse by type" : "Browse by area"}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {others.map((o) => <li key={o.href}><Link href={o.href} className="inline-block rounded-full border border-line bg-white px-3.5 py-1.5 text-sm hover:border-brand-500">{o.label} <span className="text-muted">{o.n}</span></Link></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
