import type { MetadataRoute } from "next";
import { getSiteEnv } from "@/server/env";
import { listSpaceIds } from "@/server/marketplace/service";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteEnv().APP_URL;
  let ids: { id: string; updatedAt: string }[] = [];
  try {
    ids = await listSpaceIds();
  } catch (e) {
    console.error("[sitemap]", e instanceof Error ? e.message : e);
  }
  return [{ url: base, changeFrequency: "daily", priority: 1 }, { url: `${base}/spaces`, changeFrequency: "daily", priority: 0.9 }, ...ids.map((s) => ({ url: `${base}/spaces/${s.id}`, lastModified: new Date(s.updatedAt), changeFrequency: "weekly" as const, priority: 0.7 }))];
}
