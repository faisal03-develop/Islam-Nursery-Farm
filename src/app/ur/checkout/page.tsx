import type { Metadata } from "next";
import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { CheckoutView } from "@/views/checkout";

const { metaTitle, metaText } = getDict("ur").checkout;
export const metadata: Metadata = { ...pageMeta("ur", "/checkout", metaTitle, metaText), robots: { index: false } };

export default function Page() {
  return <CheckoutView lang="ur" />;
}
