import type { MetadataRoute } from "next";
import { getSiteEnv } from "@/server/env";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }], sitemap: `${getSiteEnv().APP_URL}/sitemap.xml` };
}
