import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { database } from "./database";

/** A short hash, so visitors' addresses are never stored. */
async function visitor() {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHash("sha256").update(ip).digest("base64url").slice(0, 16);
}

/** Counts one attempt. False once this visitor passed `max` within the window. */
export async function allow(action: string, max: number, minutes: number): Promise<boolean> {
  const db = await database();
  const window = Math.floor(Date.now() / (minutes * 60_000));
  const row = await db
    .collection<{ _id: string; n: number; expires: Date }>("attempts")
    .findOneAndUpdate(
      { _id: `${action}:${await visitor()}:${window}` },
      { $inc: { n: 1 }, $setOnInsert: { expires: new Date((window + 2) * minutes * 60_000) } },
      { upsert: true, returnDocument: "after" },
    );
  return (row?.n ?? 1) <= max;
}
