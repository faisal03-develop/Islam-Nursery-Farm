import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { ShopView } from "@/views/shop";

const { metaTitle, metaText } = getDict("en").shop;
export const metadata = pageMeta("en", "/shop", metaTitle, metaText);

export default function Page() {
  return <ShopView lang="en" />;
}
