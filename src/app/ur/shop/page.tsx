import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { ShopView } from "@/views/shop";

const { metaTitle, metaText } = getDict("ur").shop;
export const metadata = pageMeta("ur", "/shop", metaTitle, metaText);

export default function Page() {
  return <ShopView lang="ur" />;
}
