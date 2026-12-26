import type { Metadata } from "next";
import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { CheckoutView } from "@/views/checkout";

const { metaTitle } = getDict("en").checkout;
export const metadata: Metadata = { ...pageMeta("en", "/checkout", metaTitle, metaTitle), robots: { index: false } };

export default function Page() {
  return <CheckoutView lang="en" />;
}
