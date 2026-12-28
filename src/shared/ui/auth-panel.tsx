"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { authClient } from "./auth-client";

/** Shows children when signed in, otherwise a bare sign-in form. */
export function AuthGate({ children, ownerOnly = false }: { children: ReactNode; ownerOnly?: boolean }) {
  const { data: session, isPending } = authClient.useSession();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (isPending && ownerOnly) return <div className="studio-skeleton" role="status" aria-label="Loading sign in"><i/><i/><i/></div>;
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
    try {
      const result = await authClient.signIn.email({ email, password });
      if (result.error) setError("Check your email and password and try again.");
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form action={submit} className="flex max-w-sm flex-col gap-2">
      <h2 className="text-2xl font-semibold">{ownerOnly ? "Sign in to Studio" : "Sign in"}</h2>
      {ownerOnly && <p className="muted">Only the site owner can edit lessons and notes.</p>}
      {ownerOnly && <label htmlFor="studio-email">Email address</label>}
      <input id={ownerOnly ? "studio-email" : undefined} name="email" autoComplete="username" type="email" required aria-label="Email" placeholder="Email"
        className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900" />
      {ownerOnly && <label htmlFor="studio-password">Password</label>}
      <input id={ownerOnly ? "studio-password" : undefined} name="password" autoComplete="current-password" type="password" required minLength={8} aria-label="Password" placeholder="Password"
        className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900" />
      <button type="submit" disabled={busy}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900">
        {busy ? "Signing in…" : "Sign in"}
      </button>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {ownerOnly && <Link className="underline" href="/docs">Back to lessons</Link>}
    </form>
  );
}
