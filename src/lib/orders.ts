import type { Lang, Text } from "@/i18n";
import type { Delivery } from "./delivery";

/** The shape of an order as the Worker sends it and the orders page shows it. */

export const statuses = ["new", "confirmed", "sent", "done", "cancelled"] as const;
export type Status = (typeof statuses)[number];
export const isStatus = (value: unknown): value is Status => statuses.includes(value as Status);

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
  number: number;
  /** Milliseconds since 1970. */
  at: number;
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

export type OrderPage = { rows: Order[]; found: number; counts: Record<Status, number>; pages: number; page: number };

/** "offline" sends the buyer to WhatsApp instead, so no order is lost. */
export type OrderResult = { saved: true; number: number } | { saved: false; reason: "invalid" | "offline" };
