import type { Env } from "./env";
import { hash, same } from "./hash";

const COOKIE = "farm_admin";
const DAYS = 14;
const MIN_LENGTH = 12;

/** The orders page stays shut until a long enough password is set. */
export const isReady = (env: Env) => (env.ADMIN_PASSWORD ?? "").length >= MIN_LENGTH;

export const isPassword = (env: Env, attempt: unknown) => same(typeof attempt === "string" ? attempt : "", env.ADMIN_PASSWORD!);

/** Only this hash is stored. The password is part of it, so changing the password signs everyone out. */
const idOf = (env: Env, token: string) => hash(`${token}:${env.ADMIN_PASSWORD}`);

const tokenIn = (request: Request) => new RegExp(`(?:^|; )${COOKIE}=([0-9a-f]{64})(?:;|$)`).exec(request.headers.get("cookie") ?? "")?.[1];

const cookie = (value: string, seconds: number, secure = true) =>
  `${COOKIE}=${value}; Path=/api/admin; Max-Age=${seconds}; HttpOnly; SameSite=Strict${secure ? "; Secure" : ""}`;

export async function isSignedIn(env: Env, request: Request): Promise<boolean> {
  const token = tokenIn(request);
  if (!token) return false;
  const found = await env.DB.prepare("SELECT 1 AS ok FROM sessions WHERE id = ? AND expires > ?").bind(await idOf(env, token), Date.now()).first();
  return found !== null;
}

/** Returns the cookie to send. */
export async function startSession(env: Env, url: URL) {
  const token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sessions WHERE expires < ?").bind(Date.now()),
    env.DB.prepare("INSERT INTO sessions (id, expires) VALUES (?, ?)").bind(await idOf(env, token), Date.now() + DAYS * 86_400_000),
  ]);
  // Plain http only happens on your own computer.
  return cookie(token, DAYS * 86_400, url.protocol === "https:");
}

export async function endSession(env: Env, request: Request) {
  const token = tokenIn(request);
  if (token) await env.DB.prepare("DELETE FROM sessions WHERE id = ?").bind(await idOf(env, token)).run();
  return cookie("", 0, new URL(request.url).protocol === "https:");
}
