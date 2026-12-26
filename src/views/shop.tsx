import { Suspense } from "react";
import { ShopBrowser, WholeShop } from "@/components/shop-browser";
import { getDict, type Lang } from "@/i18n";

export function ShopView({ lang }: { lang: Lang }) {
  const dict = getDict(lang);
  const props = { lang, dict: { shop: dict.shop, common: dict.common, delivery: dict.delivery } };
  // The fallback is the full list, so every plant is in the page's HTML.
  return (
    <Suspense fallback={<WholeShop {...props} />}>
      <ShopBrowser {...props} />
    </Suspense>
  );
}
