import type { MetadataRoute } from "next";
import { isLive, siteUrl } from "@/config/site";

export const dynamic = "force-static";

/** Closed to search engines until NEXT_PUBLIC_SITE_URL is set: sample prices should not be indexed. */
export default function robots(): MetadataRoute.Robots {
  if (!isLive) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/admin" }, sitemap: `${siteUrl}/sitemap.xml` };
}
