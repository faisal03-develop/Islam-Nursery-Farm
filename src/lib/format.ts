import { showSamplePrices } from "@/config/site";
import type { Size } from "@/data/catalogue";
import { fill, type Dict } from "@/i18n";

type Common = Dict["common"];

export const number = (n: number) => n.toLocaleString("en-US");
export const rupees = (t: Common, n: number) => fill(t.price, { n: number(n) });
export const feet = (t: Common, n: number) => fill(t.ft, { n });
export const plantCount = (t: Common, n: number) => (n === 1 ? t.plant : fill(t.plants, { n: number(n) }));

/** ۰۳۰۰ and ٠٣٠٠ → 0300, for phones with an Urdu or Arabic keyboard. */
export const latinDigits = (text: string) =>
  text.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0)).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));

/** null when the price may not be shown yet. */
export const visiblePrice = (size: Size) => (size.confirmed || showSamplePrices ? size.price : null);

export function priceLabel(t: Common, size: Size) {
  const price = visiblePrice(size);
  if (price === null) return t.askPrice;
  return rupees(t, price) + (size.confirmed ? "" : "*");
}

/** 0 for January. */
export const monthInPakistan = () =>
  Number(new Intl.DateTimeFormat("en", { month: "numeric", timeZone: "Asia/Karachi" }).format(new Date())) - 1;
