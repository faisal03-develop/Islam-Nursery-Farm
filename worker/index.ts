import { isStatus } from "@/lib/orders";
import { alertFarm } from "./alert";
import type { Env } from "./env";
import { allow } from "./limit";
import { listOrders, saveOrder, setOrderStatus } from "./orders";
import { readOrder } from "./read-order";
import { endSession, isPassword, isReady, isSignedIn, startSession } from "./session";

/**
 * Pages and photos are plain files that Cloudflare serves by itself. This Worker only answers /api,
 * so each request stays far below the free plan's 10 ms of processing.
 */
export default {
  async fetch(request, env, ctx) {
    try {
      return await route(request, env, ctx);
    } catch (error) {
      console.error("Request failed", error);
      return json({ problem: "The database is not answering. Try again in a minute." }, 503);
    }
  },
} satisfies ExportedHandler<Env>;

const MAX_BODY = 32_000;

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers } });
}

async function route(request: Request, env: Env, ctx: ExecutionContext) {
  const url = new URL(request.url);
  const call = `${request.method} ${url.pathname}`;

  let body: Record<string, unknown> = {};
  if (request.method === "POST") {
    // Browsers always name the page that sends a POST. Anything from another site stops here.
    if (request.headers.get("origin") !== url.origin) return json({ problem: "Wrong site." }, 403);
    if (!(Number(request.headers.get("content-length") ?? Infinity) <= MAX_BODY)) return json({ problem: "Too large." }, 413);
    const parsed: unknown = await request.json().catch(() => null);
    if (typeof parsed === "object" && parsed !== null) body = parsed as Record<string, unknown>;
  }

  if (call === "POST /api/orders") return json(await placeOrder(body, request, env, ctx));
  if (!url.pathname.startsWith("/api/admin/")) return json({ problem: "Not found." }, 404);
  if (!isReady(env)) return json({ problem: "This page is not set up yet. Set ADMIN_PASSWORD (12 letters or more). The README explains how." }, 503);

  if (call === "POST /api/admin/sign-in") {
    if (!(await allow(env, request, "sign-in", 10, 15))) return json({ problem: "Too many tries. Wait 15 minutes, then try again." }, 429);
    if (!(await isPassword(env, body.password))) return json({ problem: "That password is not right." }, 403);
    return json({}, 200, { "set-cookie": await startSession(env, url) });
  }

  if (!(await isSignedIn(env, request))) return json({ problem: "Sign in first." }, 401);
  switch (call) {
    case "GET /api/admin/orders":
      return json(await listOrders(env, url.searchParams));
    case "POST /api/admin/status":
      if (!Number.isInteger(body.number) || !isStatus(body.status)) return json({ problem: "Unknown status." }, 400);
      await setOrderStatus(env, body.number as number, body.status);
      return json({});
    case "POST /api/admin/sign-out":
      return json({}, 200, { "set-cookie": await endSession(env, request) });
  }
  return json({ problem: "Not found." }, 404);
}

async function placeOrder(body: Record<string, unknown>, request: Request, env: Env, ctx: ExecutionContext) {
  const order = readOrder(body);
  if (!order) return { saved: false, reason: "invalid" };
  try {
    // Generous, because many phones in Pakistan share one address.
    if (!(await allow(env, request, "order", 30, 10))) return { saved: false, reason: "offline" };
    const { number, isNew } = await saveOrder(env, order);
    if (isNew) ctx.waitUntil(alertFarm(env, number, order, new URL(request.url).origin));
    return { saved: true, number };
  } catch (error) {
    // The store keeps working: the buyer sends the same order on WhatsApp.
    console.error("Order not saved", error);
    return { saved: false, reason: "offline" };
  }
}
