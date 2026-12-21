"use client";

import { useState, type ReactNode } from "react";
import { authClient } from "./auth-client";

/** Shows children when signed in, otherwise a bare sign-in / sign-up form. */
export function AuthGate({ children, ownerOnly = false }: { children: ReactNode; ownerOnly?: boolean }) {
  const { data: session, isPending } = authClient.useSession();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (isPending) return <p className="text-sm text-zinc-500">Loading…</p>;

  if (session) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
          <span>{session.user.email}</span>
          <button className="underline" onClick={() => authClient.signOut()}>
            Sign out
          </button>
        </div>
        {children}
      </div>
    );
  }

  async function submit(form: FormData) {
    setBusy(true);
    setError(null);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const result =
      mode === "signup"
        ? await authClient.signUp.email({ email, password, name: email.split("@")[0] })
        : await authClient.signIn.email({ email, password });
    if (result.error) setError(result.error.message ?? "Could not sign in");
    setBusy(false);
  }

  return (
    <form action={submit} className="flex max-w-sm flex-col gap-2">
      <h2 className="font-medium">{mode === "signup" ? (ownerOnly ? "Create the owner account" : "Create account") : "Sign in"}</h2>
      <input name="email" type="email" required aria-label="Email" placeholder="Email"
        className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900" />
      <input name="password" type="password" required minLength={8} aria-label="Password" placeholder="Password (8+ characters)"
        className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900" />
      <button type="submit" disabled={busy}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900">
        {mode === "signup" ? "Sign up" : "Sign in"}
      </button>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button type="button" className="self-start text-sm underline" onClick={() => setMode(mode === "signup" ? "signin" : "signup")}>
        {mode === "signup" ? "Have an account? Sign in" : ownerOnly ? "First time on a new install? Create the owner account" : "New here? Create an account"}
      </button>
    </form>
  );
}
