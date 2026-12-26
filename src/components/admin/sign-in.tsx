"use client";

import { useActionState } from "react";
import { signIn } from "@/server/admin-actions";

export function SignIn() {
  const [problem, action, pending] = useActionState(signIn, "");
  return (
    <form action={action} className="flex w-full flex-col gap-3">
      <label htmlFor="password" className="font-semibold">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        aria-describedby="problem"
        className="field text-center"
      />
      <p id="problem" role="alert" className="text-base text-[#b3261e] empty:hidden">
        {problem}
      </p>
      <button disabled={pending} className="btn btn-leaf disabled:opacity-70">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
