import { ShopBrowser } from "@/components/shop-browser";
import { getDict, type Lang } from "@/i18n";

export function ShopView({ lang }: { lang: Lang }) {
  const { shop, common, delivery } = getDict(lang);
  return <ShopBrowser lang={lang} dict={{ shop, common, delivery }} />;
}
