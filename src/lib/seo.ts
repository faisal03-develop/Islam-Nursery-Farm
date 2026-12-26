import type { Metadata } from "next";
import { site } from "@/config/site";
import { href, type Lang } from "@/i18n";

/** Title, description, and links between the English and Urdu versions of a page. */
export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  const name = lang === "ur" ? site.nameUr : site.name;
  const url = href(lang, path);
  return {
    title: `${title} | ${name}`,
    description,
    alternates: {
      canonical: url,
      languages: { en: href("en", path), ur: href("ur", path), "x-default": href("en", path) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: name,
      locale: lang === "ur" ? "ur_PK" : "en_PK",
      type: "website",
      images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Fruit plants from Pattoki, for 50 years" }],
    },
    twitter: { card: "summary_large_image" },
  };
}
