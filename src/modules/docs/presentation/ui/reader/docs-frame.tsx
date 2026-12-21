"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { NavDto } from "../../../application/dto";
import type { NavLink } from "../../../domain/site-settings";
import { SearchPalette } from "./search-palette";

function containsPath(n: NavDto, current: string): boolean {
  return `/docs/${n.path}` === current || n.children.some((c) => containsPath(c, current));
}

function NavItems({ nodes, current, depth }: { nodes: NavDto[]; current: string; depth: number }) {
  return (
    <ul data-depth={depth}>
      {nodes.map((n) => (
        <NavItem key={n.id} node={n} current={current} depth={depth} />
      ))}
    </ul>
  );
}

function NavItem({ node, current, depth }: { node: NavDto; current: string; depth: number }) {
  const href = `/docs/${node.path}`;
  const hasKids = node.children.length > 0;
  const hold = containsPath(node, current);
  // null = follow the current page (the branch holding it is open); a click overrides until the next page.
  const [manual, setManual] = useState<{ at: string; open: boolean } | null>(null);
  const open = manual && manual.at === current ? manual.open : hold;
  const label = node.status !== "published" ? `${node.title} (${node.status === "draft" ? "draft" : "in review"})` : node.title;
  return (
    <li>
      <div className="nav-row">
        <Link href={href} aria-current={current === href ? "page" : undefined} data-hidden={node.visibility !== "public" || node.status !== "published"}>
          {label}
        </Link>
        {hasKids ? (
          <button type="button" className="nav-toggle" aria-expanded={open} aria-label={`${open ? "Collapse" : "Expand"} ${node.title}`} onClick={() => setManual({ at: current, open: !open })}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" style={{ transform: open ? "rotate(90deg)" : undefined }}>
              <path d="m9 6 6 6-6 6" />
            </svg>
          </button>
        ) : null}
      </div>
      {hasKids && open ? <NavItems nodes={node.children} current={current} depth={depth + 1} /> : null}
    </li>
  );
}

function ThemeToggle() {
  return (
    <button
      type="button"
      className="icon-btn"
      aria-label="Switch between light and dark"
      onClick={() => {
        const root = document.documentElement;
        const next = root.dataset.docsTheme === "dark" ? "light" : "dark";
        root.dataset.docsTheme = next;
        try {
          localStorage.setItem("docs-theme", next);
        } catch {
          // Private mode: the choice just will not persist.
        }
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}

export interface FrameProps {
  title: string;
  links: NavLink[];
  announcement: string;
  footer: string;
  tree: NavDto[];
  /** null: signed out. */
  role: string | null;
  children: ReactNode;
}

/** The docs chrome: header, navigation, search. Content arrives as server-rendered children. */
export function DocsFrame({ title, links, announcement, footer, tree, role, children }: FrameProps) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const isStaff = role === "admin" || role === "teacher";

  const openSearch = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setSearch(true);
  }, []);
  const closeSearch = useCallback(() => {
    setSearch(false);
    opener.current?.focus?.();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        openSearch();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openSearch]);

  return (
    <div className="docs-frame" data-menu={menu}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="docs-header">
        <Link href="/docs" className="brand">{title}</Link>
        <button type="button" className="icon-btn" aria-label="Search documentation" onClick={openSearch}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </button>
        <button type="button" className="icon-btn" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
      </header>
      <aside className="docs-side" aria-label="Documentation" onClick={(e) => (e.target as HTMLElement).closest("a") && setMenu(false)}>
        <Link href="/docs" className="brand">{title}</Link>
        <button type="button" className="search-btn" onClick={openSearch} aria-label="Search documentation">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          Search
          <kbd>Ctrl K</kbd>
        </button>
        <nav>
          {tree.length ? <NavItems nodes={tree} current={pathname} depth={0} /> : <p>No pages yet.</p>}
        </nav>
        <div className="side-foot">
          {links.map((l) => (
            <a key={l.href + l.label} href={l.href} {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
          ))}
          <span className="grow" />
          {isStaff ? <Link href="/studio">Studio</Link> : null}
          <ThemeToggle />
        </div>
      </aside>
      <button type="button" className="scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setMenu(false)} />
      <div id="main" className="docs-main" tabIndex={-1}>
        {announcement ? <div className="announce" role="note">{announcement}</div> : null}
        {children}
        {footer ? <footer className="docs-footer">{footer}</footer> : null}
      </div>
      {search ? <SearchPalette tree={tree} onClose={closeSearch} /> : null}
    </div>
  );
}
