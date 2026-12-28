"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRef, type ReactNode } from "react";
import { authClient } from "@/shared/ui/auth-client";
import { AuthGate } from "@/shared/ui/auth-panel";
import { Icon, LeaveGuard, StudioLink, StudioSkeleton } from "./studio-ui";
import { NightOwl } from "../reader/night-owl";
import { NotebookMark } from "../notebook-mark";
import { studioApi } from "./api";
import { fontClasses } from "../fonts";

function Inner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const qc = useQueryClient();
  const { data: session, isPending } = authClient.useSession();
  const guard = useRef<(() => Promise<boolean>) | null>(null);
  const me = useQuery({ queryKey: ["docs", "me", session?.user.id], queryFn: studioApi.me, enabled: !!session });
  const role = me.data?.role;
  if (isPending || (session && me.isPending)) return <StudioSkeleton kind="shell" />;
  if (!session) return (
    <main className="studio-entry">
      <div className="studio-intro">
        <NightOwl className="entry-owl" />
        <h1>Notebook Studio</h1>
      </div>
      <div className="studio-signin"><AuthGate ownerOnly>{null}</AuthGate></div>
    </main>
  );
  const signOut = async () => {
    if (guard.current && !await guard.current()) return;
    await authClient.signOut();
    qc.removeQueries({ queryKey: ["docs"] });
    router.replace("/docs");
    router.refresh();
  };
  if (role !== "admin") return (
    <main className="studio-denied">
      <h1>{me.isError ? "Could not verify your account" : "Owner access required"}</h1>
      <p>{me.isError ? "Try refreshing the page." : "Sign in with the owner account to edit lessons."}</p>
      <Link href="/docs">Return to library</Link>
      <button className="btn" onClick={signOut}>Sign out</button>
    </main>
  );
  return (
    <LeaveGuard value={guard}>
      <div className="studio-workspace">
        <header className="studio-rail">
          <StudioLink href="/studio" className="studio-wordmark">
            <NotebookMark />Notebook Studio
          </StudioLink>
          <nav aria-label="Studio">
            <StudioLink href="/studio" active={pathname === "/studio" || pathname.startsWith("/studio/pages/")}><Icon name="pages" />Organizer</StudioLink>
            <StudioLink href="/studio/settings" active={pathname === "/studio/settings"}><Icon name="settings" />Settings</StudioLink>
            <StudioLink href="/docs"><Icon name="open" />Library</StudioLink>
          </nav>
          <div className="studio-account">
            <button type="button" aria-label="Toggle light and dark theme" onClick={() => {
              const root = document.documentElement;
              root.dataset.docsTheme = root.dataset.docsTheme === "dark" ? "light" : "dark";
              try { localStorage.setItem("docs-theme", root.dataset.docsTheme); } catch { /* Session only. */ }
            }}><Icon name="theme" /><span>Switch theme</span></button>
            <div title={session.user.email}>{session.user.email.charAt(0).toUpperCase()}</div>
            <button onClick={signOut} aria-label="Sign out"><Icon name="signout" /><span>Sign out</span></button>
          </div>
        </header>
        <main className="studio-main">{children}</main>
      </div>
    </LeaveGuard>
  );
}

export function StudioShell({ children }: { children: ReactNode }) {
  return (
    <div className={`studio-frame ${fontClasses}`}>
      <Inner>{children}</Inner>
    </div>
  );
}
