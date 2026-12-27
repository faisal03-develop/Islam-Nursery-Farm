import type { Env } from "./env";
import { hash } from "./hash";

/** Counts one attempt. False once this visitor passed `max` within the window. */
export async function allow(env: Env, request: Request, action: string, max: number, minutes: number): Promise<boolean> {
  // A short hash, so visitors' addresses are never stored.
  const visitor = (await hash(request.headers.get("cf-connecting-ip") ?? "unknown")).slice(0, 16);
  const window = Math.floor(Date.now() / (minutes * 60_000));
  const n = await env.DB.prepare(
    "INSERT INTO attempts (id, n, expires) VALUES (?, 1, ?) ON CONFLICT (id) DO UPDATE SET n = n + 1 RETURNING n",
  )
    .bind(`${action}:${visitor}:${window}`, (window + 1) * minutes * 60_000)
    .first<number>("n");
  if (n === 1) await env.DB.prepare("DELETE FROM attempts WHERE expires < ?").bind(Date.now()).run();
  return (n ?? 1) <= max;
}
