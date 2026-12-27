import { cities, type CityId } from "@/config/site";
import { getDict, type Lang } from "@/i18n";
import { deliveryFor } from "@/lib/delivery";
import { visiblePrice } from "@/lib/format";
import { cleanLines, fullLines } from "@/lib/lines";
import { parseMobile, paymentsFor, summarise } from "@/lib/order";
import type { Order } from "@/lib/orders";

export type NewOrder = Omit<Order, "number" | "at" | "status"> & { requestId: string };

const text = (value: unknown, max: number) =>
  typeof value === "string"
    ? value
        .replace(/[\p{Cc}\p{Cf}]+/gu, " ")
        .trim()
        .slice(0, max)
    : "";

/**
 * Anyone can send anything, so every field is checked again here,
 * and prices come from the catalogue, never from the browser. null: not a valid order.
 */
export function readOrder(raw: Record<string, unknown>): NewOrder | null {
  const lang: Lang = raw.lang === "ur" ? "ur" : "en";
  const lines = fullLines(cleanLines(Array.isArray(raw.lines) ? raw.lines.slice(0, 100) : []));
  const city = cities.find((c) => c.id === raw.city);
  const name = text(raw.name, 60);
  const phone = parseMobile(text(raw.phone, 60));
  const address = text(raw.address, 200);
  const requestId = typeof raw.id === "string" && /^[0-9a-f]{32}$/.test(raw.id) ? raw.id : null;
  if (!requestId || !city || !name || !phone || lines.length === 0) return null;

  const sum = summarise(lines, city.id as CityId);
  const travels = sum.coming.length + sum.truck.length > 0;
  const payment = paymentsFor(getDict("en").checkout, travels)[Number(raw.payment)]?.[0];
  if (!payment || (travels && !address)) return null;

  return {
    requestId,
    lang,
    name,
    phone,
    city: travels ? city.en : null,
    address: travels ? address : null,
    payment,
    lines: lines.map((l) => ({
      slug: l.slug,
      name: l.product.name,
      ...(l.variety === undefined ? {} : { variety: l.product.varieties![l.variety] }),
      ft: l.ft,
      qty: l.qty,
      price: visiblePrice(l.size),
      sample: !l.size.confirmed,
      delivery: deliveryFor(l.product, l.ft),
    })),
    plants: sum.plants,
    fee: sum.fee,
    total: sum.total,
  };
}
