"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { adminReady, endSession, isAdmin, isPassword, startSession } from "./auth";
import { allow } from "./limit";
import { setOrderStatus, statuses } from "./orders";

export async function signIn(_: string, form: FormData): Promise<string> {
  if (!adminReady) return "The orders page is not set up yet.";
  try {
    if (!(await allow("sign-in", 10, 15))) return "Too many tries. Wait 15 minutes, then try again.";
  } catch (error) {
    console.error("Sign-in check failed", error);
    return "The database is not answering. Try again in a minute.";
  }
  if (!isPassword(String(form.get("password") ?? ""))) return "That password is not right.";
  await startSession();
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin");
}

export async function changeStatus(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const status = statuses.find((s) => s === form.get("status"));
  if (status) await setOrderStatus(String(form.get("id")), status);
  refresh();
}
