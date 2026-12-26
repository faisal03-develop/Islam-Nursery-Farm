import "server-only";
import { MongoServerError, ObjectId, type Filter } from "mongodb";
import type { Lang, Text } from "@/i18n";
import type { Delivery } from "@/lib/delivery";
import { latinDigits } from "@/lib/format";
import { database } from "./database";

export const statuses = ["new", "confirmed", "sent", "done", "cancelled"] as const;
export type Status = (typeof statuses)[number];

export type OrderLine = {
  slug: string;
  name: Text;
  variety?: Text;
  ft: number;
  qty: number;
  /** null: the store showed "Ask for price". */
  price: number | null;
  /** A sample price the farm has not confirmed. */
  sample: boolean;
  delivery: Delivery;
};

export type Order = {
  requestId: string;
  number: number;
  at: Date;
  status: Status;
  lang: Lang;
  name: string;
  phone: string;
  city: string | null;
  address: string | null;
  payment: string;
  lines: OrderLine[];
  plants: number | null;
  /** null: the farm has to name it. */
  fee: number | null;
  total: number | null;
};

const FIRST_NUMBER = 1001;
const PAGE = 20;

async function orders() {
  return (await database()).collection<Order>("orders");
}

async function nextNumber() {
  const row = await (await database())
    .collection<{ _id: string; n: number }>("counters")
    .findOneAndUpdate({ _id: "orders" }, { $inc: { n: 1 } }, { upsert: true, returnDocument: "after" });
  return FIRST_NUMBER - 1 + row!.n;
}

/** Saves an order once. Sending the same requestId again returns the first number. */
export async function saveOrder(order: Omit<Order, "number" | "at" | "status">): Promise<number> {
  const all = await orders();
  const earlier = await all.findOne({ requestId: order.requestId }, { projection: { number: 1 } });
  if (earlier) return earlier.number;

  const number = await nextNumber();
  try {
    await all.insertOne({ ...order, number, at: new Date(), status: "new" });
    return number;
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      const winner = await all.findOne({ requestId: order.requestId });
      if (winner) return winner.number;
    }
    throw error;
  }
}

export async function listOrders({ status, search, page }: { status?: Status; search: string; page: number }) {
  const all = await orders();
  const filter: Filter<Order> = status ? { status } : {};
  if (search) {
    const text = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const digits = latinDigits(search).replace(/\D/g, "");
    filter.$or = [
      { name: { $regex: text, $options: "i" } },
      ...(digits ? [{ phone: { $regex: digits.replace(/^(0092|92)/, "0") } }, { number: Number(digits) }] : []),
    ];
  }
  const [found, grouped] = await Promise.all([
    all.countDocuments(filter),
    all.aggregate<{ _id: Status; n: number }>([{ $group: { _id: "$status", n: { $sum: 1 } } }]).toArray(),
  ]);
  const counts = Object.fromEntries(statuses.map((s) => [s, grouped.find((g) => g._id === s)?.n ?? 0])) as Record<Status, number>;
  const pages = Math.max(1, Math.ceil(found / PAGE));
  const shown = Math.min(page, pages);
  const rows = await all
    .find(filter)
    .sort({ at: -1 })
    .skip((shown - 1) * PAGE)
    .limit(PAGE)
    .toArray();
  return { rows, found, counts, pages, page: shown };
}

export async function setOrderStatus(id: string, status: Status) {
  if (!ObjectId.isValid(id)) return;
  await (await orders()).updateOne({ _id: new ObjectId(id) }, { $set: { status } });
}
