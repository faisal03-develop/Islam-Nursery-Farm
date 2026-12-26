import "server-only";
import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { hasDatabase } from "./database";

const COOKIE = "farm_admin";
const DAYS = 14;
const MIN_LENGTH = 12;

const password = process.env.ADMIN_PASSWORD ?? "";

/** The orders page stays shut until both settings exist. */
export const adminReady = hasDatabase && password.length >= MIN_LENGTH;

/** Sessions are signed with a key made from the password, so changing it signs everyone out. */
let key: Buffer | undefined;
const sign = (value: string) => {
  key ??= scryptSync(password, "islam-nursery-admin", 32);
  return createHmac("sha256", key).update(value).digest("base64url");
};

const digest = (value: string) => createHash("sha256").update(value).digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export const isPassword = (attempt: string) => adminReady && same(attempt, password);

export async function isAdmin(): Promise<boolean> {
  if (!adminReady) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return Boolean(expires && signature) && same(signature, sign(expires)) && Number(expires) > Date.now();
}

export async function startSession() {
  const expires = String(Date.now() + DAYS * 86_400_000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "strict",
    // Plain http only happens on your own computer or network.
    secure: (await headers()).get("x-forwarded-proto")?.startsWith("https") ?? process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: DAYS * 86_400,
  });
}

export async function endSession() {
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
}
