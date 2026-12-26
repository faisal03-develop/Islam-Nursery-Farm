"use server";

import { cities, type CityId } from "@/config/site";
import { getDict } from "@/i18n";
import { deliveryFor } from "@/lib/delivery";
import { visiblePrice } from "@/lib/format";
import { cleanLines, fullLines } from "@/lib/lines";
import { parseMobile, paymentsFor, summarise } from "@/lib/order";
import { hasDatabase } from "./database";
import { allow } from "./limit";
import { saveOrder } from "./orders";

export type OrderResult = { saved: true; number: number } | { saved: false; reason: "invalid" | "offline" };

const text = (value: unknown, max: number) =>
  typeof value === "string"
    ? value
        .replace(/[\p{Cc}\p{Cf}]+/gu, " ")
        .trim()
        .slice(0, max)
    : "";

/**
 * Anyone can call this with anything, so every field is checked again here,
 * and prices come from the catalogue, never from the browser.
 */
export async function placeOrder(input: unknown): Promise<OrderResult> {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const lang = raw.lang === "ur" ? "ur" : "en";
  const lines = fullLines(cleanLines(Array.isArray(raw.lines) ? raw.lines.slice(0, 100) : []));
  const city = cities.find((c) => c.id === raw.city);
  const name = text(raw.name, 60);
  const phone = parseMobile(text(raw.phone, 60));
  const address = text(raw.address, 200);
  const requestId = typeof raw.id === "string" && /^[0-9a-f]{32}$/.test(raw.id) ? raw.id : null;

  if (!requestId || !city || !name || !phone || lines.length === 0) return { saved: false, reason: "invalid" };

  const sum = summarise(lines, city.id as CityId);
  const travels = sum.coming.length + sum.truck.length > 0;
  const payment = paymentsFor(getDict("en").checkout, travels)[Number(raw.payment)]?.[0];
  if (!payment || (travels && !address)) return { saved: false, reason: "invalid" };

  // Without a database the store still works: the buyer sends the order on WhatsApp.
  if (!hasDatabase) return { saved: false, reason: "offline" };
  try {
    // Generous, because many phones in Pakistan share one address.
    if (!(await allow("order", 30, 10))) return { saved: false, reason: "offline" };
    const number = await saveOrder({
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
    });
    return { saved: true, number };
  } catch (error) {
    console.error("Order not saved", error);
    return { saved: false, reason: "offline" };
  }
}
