"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "@/lib/api";

export function SignIn({ onDone }: { onDone: () => Promise<void> }) {
  const [problem, setProblem] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    setPending(true);
    const answer = await signIn(String(new FormData(form).get("password") ?? ""));
    if (answer.problem) {
      setProblem(answer.problem);
      form.reset();
    } else await onDone();
    setPending(false);
  }

  // post, so a press before the page is ready never puts the password in the address bar.
  return (
    <form method="post" onSubmit={submit} className="flex w-full flex-col gap-3">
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
