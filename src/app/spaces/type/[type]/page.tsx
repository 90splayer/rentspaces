import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Landing } from "@/components/Landing";
import { getFacets } from "@/server/marketplace/service";
import { landingCopy, resolveType } from "@/server/marketplace/seo";
import { typeSlug } from "@/lib/slug";

export const dynamic = "force-dynamic";
const load = cache(async (slug: string) => {
  const facets = await getFacets();
  const type = resolveType(facets, slug);
  return type ? { facets, type, total: facets.types.find((t) => t.type === type)!.count } : null;
});
const pageOf = (v: string | string[] | undefined) => Math.min(Math.max(Number(Array.isArray(v) ? v[0] : v) || 1, 1), 500);

export async function generateMetadata({ params, searchParams }: { params: Promise<{ type: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  const c = await load((await params).type);
  if (!c) return { title: "Not found", robots: { index: false } };
  const copy = landingCopy("type", c.type, c.total);
  const page = pageOf((await searchParams).page);
  return { title: copy.title, description: copy.description, alternates: { canonical: `/spaces/type/${typeSlug(c.type)}${page > 1 ? `?page=${page}` : ""}` } };
}

export default async function TypePage({ params, searchParams }: { params: Promise<{ type: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const c = await load((await params).type);
  if (!c) notFound();
  return <Landing kind="type" name={c.type} path={`/spaces/type/${typeSlug(c.type)}`} facets={c.facets} page={pageOf((await searchParams).page)} />;
}
