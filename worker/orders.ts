import { latinDigits } from "@/lib/format";
import { isStatus, statuses, type Order, type OrderPage, type Status } from "@/lib/orders";
import type { Env } from "./env";
import type { NewOrder } from "./read-order";

const PAGE = 20;
const COLUMNS = "number, at, status, lang, name, phone, city, address, payment, lines, plants, fee, total";

const numberOf = (env: Env, requestId: string) =>
  env.DB.prepare("SELECT number FROM orders WHERE request_id = ?").bind(requestId).first<number>("number");

/** Saves an order once. Sending the same requestId again returns the first number. */
export async function saveOrder(env: Env, o: NewOrder): Promise<{ number: number; isNew: boolean }> {
  // Looked up first, because a refused insert would use up an order number.
  const earlier = await numberOf(env, o.requestId);
  if (earlier !== null) return { number: earlier, isNew: false };

  const added = await env.DB.prepare(
    `INSERT INTO orders (request_id, at, lang, name, phone, city, address, payment, lines, plants, fee, total)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (request_id) DO NOTHING RETURNING number`,
  )
    .bind(o.requestId, Date.now(), o.lang, o.name, o.phone, o.city, o.address, o.payment, JSON.stringify(o.lines), o.plants, o.fee, o.total)
    .first<number>("number");
  if (added !== null) return { number: added, isNew: true };

  // The same order arrived twice at the same moment, and the other one won.
  const winner = await numberOf(env, o.requestId);
  if (winner === null) throw new Error("Order neither added nor found");
  return { number: winner, isNew: false };
}

export async function listOrders(env: Env, query: URLSearchParams): Promise<OrderPage> {
  const status = query.get("status");
  const search = (query.get("q") ?? "").replace(/\p{Cc}/gu, "").trim().slice(0, 60);
  const asked = Math.max(1, Math.floor(Number(query.get("page"))) || 1);

  const where: string[] = [];
  const values: (string | number)[] = [];
  if (isStatus(status)) {
    where.push("status = ?");
    values.push(status);
  }
  if (search) {
    const digits = latinDigits(search).replace(/\D/g, "");
    // instr, not LIKE: % and _ are ordinary letters here.
    where.push(`(instr(lower(name), ?) > 0${digits ? " OR instr(phone, ?) > 0 OR number = ?" : ""})`);
    values.push(search.toLowerCase());
    if (digits) values.push(digits.replace(/^(0092|92)/, "0"), Number(digits));
  }
  const filter = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const grouped = await env.DB.prepare("SELECT status, n FROM order_counts").all<{ status: Status; n: number }>();
  const counts = Object.fromEntries(statuses.map((s) => [s, grouped.results.find((g) => g.status === s)?.n ?? 0])) as Record<Status, number>;
  // Counting by hand reads every order, so only a search does it.
  const found = search
    ? ((await env.DB.prepare(`SELECT count(*) AS n FROM orders ${filter}`).bind(...values).first<number>("n")) ?? 0)
    : isStatus(status)
      ? counts[status]
      : Object.values(counts).reduce((a, b) => a + b, 0);

  const pages = Math.max(1, Math.ceil(found / PAGE));
  const page = Math.min(asked, pages);
  const { results } = await env.DB.prepare(`SELECT ${COLUMNS} FROM orders ${filter} ORDER BY number DESC LIMIT ? OFFSET ?`)
    .bind(...values, PAGE, (page - 1) * PAGE)
    .all<Omit<Order, "lines"> & { lines: string }>();
  return { rows: results.map((r) => ({ ...r, lines: JSON.parse(r.lines) })), found, counts, pages, page };
}

export async function setOrderStatus(env: Env, number: number, status: Status) {
  await env.DB.prepare("UPDATE orders SET status = ? WHERE number = ?").bind(status, number).run();
}
