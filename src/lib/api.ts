import type { OrderPage, OrderResult, Status } from "./orders";

/** Calls to the Worker in /worker, which is the only code that runs on Cloudflare. */
const post = (path: string, body: unknown) =>
  fetch(`/api${path}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

export const offline: OrderResult = { saved: false, reason: "offline" };

export async function placeOrder(order: object): Promise<OrderResult> {
  try {
    return await (await post("/orders", order)).json();
  } catch {
    return offline;
  }
}

/** `problem` is "sign-in" when nobody is signed in, or a sentence to show. */
export type Answer<T> = { data: T; problem?: undefined } | { data?: undefined; problem: string };

async function ask<T>(call: Promise<Response>): Promise<Answer<T>> {
  try {
    const answer = await call;
    const body = await answer.json();
    if (answer.ok) return { data: body };
    return { problem: answer.status === 401 ? "sign-in" : (body.problem ?? "Something went wrong. Try again.") };
  } catch {
    return { problem: "No connection. Check the internet, then try again." };
  }
}

export const getOrders = (query: string) => ask<OrderPage>(fetch(`/api/admin/orders?${query}`));
export const signIn = (password: string) => ask<object>(post("/admin/sign-in", { password }));
export const signOut = () => ask<object>(post("/admin/sign-out", {}));
export const setStatus = (number: number, status: Status) => ask<object>(post("/admin/status", { number, status }));
