import { getDict } from "@/i18n";
import { feet, rupees } from "@/lib/format";
import type { Env } from "./env";
import type { NewOrder } from "./read-order";

const t = getDict("en").common;

/** Emails the farm about a new order. The order is already saved, so a failed email never harms it. */
export async function alertFarm(env: Env, number: number, o: NewOrder, origin: string) {
  if (!env.EMAIL || !env.ALERT_FROM || !env.ALERT_TO) return;
  const total = o.total === null ? "to agree" : rupees(t, o.total);
  try {
    await env.EMAIL.send({
      from: env.ALERT_FROM,
      to: env.ALERT_TO,
      subject: `New order ${number}: ${total}`,
      text: [
        ...o.lines.map((l) => `${l.qty} x ${l.name.en}${l.variety ? `, ${l.variety.en}` : ""}, ${feet(t, l.ft)}`),
        "",
        `Total: ${total}`,
        `Name: ${o.name}`,
        `Phone: ${o.phone}`,
        o.address ? `Deliver to: ${o.address}, ${o.city}` : "Collects from the farm",
        `Payment: ${o.payment}`,
        "",
        `Open the orders page: ${origin}/admin`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Order email not sent", number, error);
  }
}
