import type { MetadataRoute } from "next";
import { getSiteEnv } from "@/server/env";
import { getFacets, listSpaceIds } from "@/server/marketplace/service";
import { citySlug, spacePath, typeSlug } from "@/lib/slug";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteEnv().APP_URL;
  const entries: MetadataRoute.Sitemap = [{ url: base, changeFrequency: "daily", priority: 1 }, { url: `${base}/spaces`, changeFrequency: "daily", priority: 0.9 }];
  try {
    const [spaces, facets] = await Promise.all([listSpaceIds(), getFacets()]);
    // Landing pages only exist while they have live spaces, because the facets only count live ones.
    for (const c of facets.cities) if (citySlug(c.city)) entries.push({ url: `${base}/spaces/in/${citySlug(c.city)}`, changeFrequency: "daily", priority: 0.8 });
    for (const t of facets.types) entries.push({ url: `${base}/spaces/type/${typeSlug(t.type)}`, changeFrequency: "daily", priority: 0.8 });
    for (const s of spaces) entries.push({ url: `${base}${spacePath(s.id, s.name)}`, lastModified: new Date(s.updatedAt), changeFrequency: "weekly", priority: 0.7 });
  } catch (e) {
    console.error("[sitemap]", e instanceof Error ? e.message : e);
  }
  return entries;
}
