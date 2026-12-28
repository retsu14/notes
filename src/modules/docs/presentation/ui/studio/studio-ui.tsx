"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useContext, type ReactNode, type RefObject } from "react";

const paths = {
  book: "M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1ZM12 6v14",
  pages: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  settings: "M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z",
  open: "M6 18 18 6M7 6h11v11",
  back: "M20 12H4m7-7-7 7 7 7",
  signout: "M10 4H4v16h6m0-8h11m-5-5 5 5-5 5",
  add: "M12 5v14M5 12h14",
  page: "M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4",
  folder: "M3 6q0-2 2-2h5l3 3h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2zM3 10h18",
  search: "M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 6 5 5",
  edit: "M4 20l5-1L21 7l-4-4L5 15l-1 5Zm10-14 4 4M5 15l4 4",
  check: "M4 12l5 5L20 6",
  history: "M3 10a9 9 0 1 1 1 7M3 4v6h6m3-3v6l4 2",
  theme: "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z",
  more: "M5 12h.1M12 12h.1M19 12h.1",
  down: "M6 9l6 6 6-6",
};
export function Icon({ name, size = 19 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={name === "more" ? 4 : 1.75} strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export const LeaveGuard = createContext<RefObject<(() => Promise<boolean>) | null> | null>(null);

export function StudioLink({ href, children, active, className }: {
  href: string; children: ReactNode; active?: boolean; className?: string;
}) {
  const guard = useContext(LeaveGuard);
  const router = useRouter();
  return <Link href={href} className={className} aria-current={active ? "page" : undefined} onNavigate={e => {
    const save = guard?.current;
    if (!save) return;
    e.preventDefault();
    void save().then(ok => { if (ok) router.push(href); });
  }}>{children}</Link>;
}

export function StudioSkeleton({ kind = "list" }: { kind?: "list" | "editor" | "settings" | "body" | "history" | "shell" }) {
  const count = kind === "history" ? 3 : kind === "settings" ? 5 : 7;
  return <div role="status" aria-label="Loading Studio" className={`studio-skeleton sk-${kind}`}>
    {kind === "shell" && <div className="sk-rail" aria-hidden="true"><i/><i/><i/><i/></div>}
    <div aria-hidden="true">
      {kind !== "body" && kind !== "history" && <header><i/><i/></header>}
      <div className="sk-lines">{Array.from({ length: count }, (_, i) =>
        <div key={i}><i/><i/><i/></div>)}</div>
    </div>
  </div>;
}
