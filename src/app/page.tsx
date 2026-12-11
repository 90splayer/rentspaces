import type { Metadata } from "next";
import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { SpaceCardView } from "@/components/SpaceCard";
import { getFacets, searchSpaces, type Facets, type SearchResult } from "@/server/marketplace/service";
import { parseSearch } from "@/server/marketplace/params";
import { SPACE_TYPES } from "@/lib/format";
import { typeSlug } from "@/lib/slug";
import { JsonLd } from "@/components/JsonLd";
import { getSiteEnv } from "@/server/env";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { alternates: { canonical: "/" } };

const EMPTY: Facets = { total: 0, cities: [], types: [], priceMinMinor: null, priceMaxMinor: null };

export default async function Home() {
  let facets = EMPTY;
  let latest: SearchResult | null = null;
  try {
    [facets, latest] = await Promise.all([getFacets(), searchSpaces({ ...parseSearch({}), page: 1 })]);
  } catch (e) {
    console.error("[home] marketplace unavailable", e instanceof Error ? e.message : e);
  }
  const spacity = getSiteEnv().SPACITY_URL;
  const types = SPACE_TYPES.filter((t) => facets.types.some((x) => x.type === t.value));
  const site = getSiteEnv().APP_URL;
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Organization", name: "Rent Spaces", url: site, logo: `${site}/logo.png` },
        { "@context": "https://schema.org", "@type": "WebSite", name: "Rent Spaces", url: site, inLanguage: "en-NG" },
      ]} />
      <section className="bg-brand-800 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-400">Lagos · by the hour</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">Find the right space. <span className="text-accent-400">Book by the hour.</span></h1>
          <p className="mt-5 max-w-xl text-lg text-brand-100">Meeting rooms, boardrooms, event halls, studios and desks from real venues, with live availability and prices up front.</p>
          <div className="mt-8"><SearchForm facets={facets} values={{}} variant="hero" /></div>
          {types.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Popular types">
              {types.map((t) => (
                <li key={t.value}><Link href={`/spaces/type/${typeSlug(t.value)}`} className="inline-block rounded-full border border-brand-500 px-3.5 py-1.5 text-sm text-brand-100 hover:border-accent-400 hover:text-white">{t.label}</Link></li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-brand-800">{latest && latest.rows.length ? "Newly listed" : "Spaces"}</h2>
          {latest && latest.total > 0 && <Link href="/spaces" className="text-sm font-semibold text-accent-700 hover:underline">See all {latest.total} →</Link>}
        </div>
        {latest && latest.rows.length > 0 ? (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latest.rows.slice(0, 6).map((s, i) => <li key={s.id} className="contents"><SpaceCardView s={s} priority={i < 3} /></li>)}
          </ul>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-brand-200 bg-white p-8 text-center">
            <p className="text-lg font-semibold text-brand-800">The first venues are being approved right now.</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">Own a space in Lagos? List it on Rent Spaces and start getting booking requests.</p>
            <a href={`${spacity}/register`} className="mt-5 inline-block rounded-lg bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">List your space</a>
          </div>
        )}
      </section>

      <section id="how" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-800">How it works</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              ["1", "Search", "Filter by place, type, size and price. Every space shows what is included and what it costs per hour."],
              ["2", "Pick a time", "See the hours that are really free, straight from the venue's own calendar. No back-and-forth to find out."],
              ["3", "Request and pay the venue", "Send your request; the venue confirms and you settle with them directly."],
            ].map(([n, t, d]) => (
              <li key={n} className="rounded-2xl border border-line bg-surface p-6">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-500 text-sm font-bold text-white">{n}</span>
                <h3 className="mt-4 text-lg font-semibold text-brand-800">{t}</h3>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-brand-800 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold">Own a space? Fill your quiet hours.</h2>
            <p className="mt-2 max-w-xl text-brand-100">Manage bookings, availability and payments in Spacity, then list on Rent Spaces when you are ready. We review every listing before it goes live.</p>
          </div>
          <a href={`${spacity}/register`} className="shrink-0 rounded-lg bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600">Get started</a>
        </div>
      </section>
    </>
  );
}
