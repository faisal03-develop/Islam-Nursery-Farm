import { showSamplePrices } from "@/config/site";
import type { Size } from "@/data/catalogue";
import { fill, type Dict } from "@/i18n";

type Common = Dict["common"];

export const number = (n: number) => n.toLocaleString("en-US");
export const rupees = (t: Common, n: number) => fill(t.price, { n: number(n) });
export const feet = (t: Common, n: number) => fill(t.ft, { n });
export const plantCount = (t: Common, n: number) => (n === 1 ? t.plant : fill(t.plants, { n: number(n) }));

/** null when the price may not be shown yet. */
export const visiblePrice = (size: Size) => (size.confirmed || showSamplePrices ? size.price : null);

export function priceLabel(t: Common, size: Size) {
  const price = visiblePrice(size);
  if (price === null) return t.askPrice;
  return rupees(t, price) + (size.confirmed ? "" : "*");
}
