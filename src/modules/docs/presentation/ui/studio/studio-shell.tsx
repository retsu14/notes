"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { authClient } from "@/shared/ui/auth-client";
import { AuthGate } from "@/shared/ui/auth-panel";
import { studioApi } from "./api";
import { fontClasses } from "../fonts";

const THEME_SCRIPT = `try{var t=localStorage.getItem("docs-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.docsTheme=t}catch(e){}`;

function Inner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const me = useQuery({ queryKey: ["docs", "me", session?.user.id], queryFn: studioApi.me, enabled: !!session });
  const role = me.data?.role;
  const staff = role === "admin" || role === "teacher";
  const link = (href: string, label: string) => (
    <Link href={href} aria-current={pathname === href || (href !== "/studio" && pathname.startsWith(href)) ? "page" : undefined}>{label}</Link>
  );

  if (me.isPending) return <p className="muted">Loading…</p>;
  if (!staff) {
    return (
      <div role="alert" className="alert" style={{ borderColor: "var(--line)", color: "var(--fg)" }}>
        <p><strong>This account cannot edit the documentation.</strong></p>
        <p>Only the owner account can use Studio.</p>
        <p><Link href="/docs">Back to the documentation</Link></p>
      </div>
    );
  }
  return (
    <>
      <header className="studio-top">
        <Link href="/docs" style={{ fontWeight: 650, textDecoration: "none" }}>Docs</Link>
        <nav aria-label="Studio">
          {link("/studio", "Pages")}
          {role === "admin" ? link("/studio/settings", "Site settings") : null}
          {role === "admin" ? link("/studio/users", "People") : null}
        </nav>
      </header>
      {children}
    </>
  );
}

export function StudioShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    const t = document.documentElement.dataset.docsTheme;
    if (!t) {
      try {
        const saved = localStorage.getItem("docs-theme");
        document.documentElement.dataset.docsTheme = saved ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      } catch {
        document.documentElement.dataset.docsTheme = "light";
      }
    }
  }, []);
  return (
    <div className={`studio-frame ${fontClasses}`}>
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      <main className="studio-main">
        <AuthGate ownerOnly>
          <Inner>{children}</Inner>
        </AuthGate>
      </main>
    </div>
  );
}
