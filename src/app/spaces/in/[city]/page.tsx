import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Landing } from "@/components/Landing";
import { getFacets } from "@/server/marketplace/service";
import { landingCopy, resolveCity } from "@/server/marketplace/seo";
import { citySlug } from "@/lib/slug";

export const dynamic = "force-dynamic";
const load = cache(async (slug: string) => {
  const facets = await getFacets();
  const city = resolveCity(facets, slug);
  return city ? { facets, city, total: facets.cities.find((c) => c.city === city)!.count } : null;
});
const pageOf = (v: string | string[] | undefined) => Math.min(Math.max(Number(Array.isArray(v) ? v[0] : v) || 1, 1), 500);

export async function generateMetadata({ params, searchParams }: { params: Promise<{ city: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  const c = await load((await params).city);
  if (!c) return { title: "Not found", robots: { index: false } };
  const copy = landingCopy("city", c.city, c.total);
  const page = pageOf((await searchParams).page);
  return { title: copy.title, description: copy.description, alternates: { canonical: `/spaces/in/${citySlug(c.city)}${page > 1 ? `?page=${page}` : ""}` } };
}

export default async function CityPage({ params, searchParams }: { params: Promise<{ city: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const c = await load((await params).city);
  if (!c) notFound();
  return <Landing kind="city" name={c.city} path={`/spaces/in/${citySlug(c.city)}`} facets={c.facets} page={pageOf((await searchParams).page)} />;
}
