import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { products } from "@/data/catalogue";
import { href } from "@/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/shop", "/orchards", "/our-farm", ...products.map((p) => `/shop/${p.slug}`)];
  return paths.map((path) => ({
    url: siteUrl + href("en", path),
    alternates: { languages: { en: siteUrl + href("en", path), ur: siteUrl + href("ur", path) } },
  }));
}
