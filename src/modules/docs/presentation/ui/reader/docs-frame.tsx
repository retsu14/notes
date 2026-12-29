"use client";

import { semesters } from "../../../application/courses/types";
import { sameSubject } from "./notebook-index";
import { NotebookMark } from "../notebook-mark";
import { SiteFooter } from "./site-footer";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { NavDto } from "../../../application/dto";
import type { NavLink } from "../../../domain/site-settings";
import { SearchPalette } from "./search-palette";

export const NotebookTree = createContext<NavDto[]>([]);
const SearchContext = createContext<(() => void) | undefined>(undefined);

export function LibrarySearch({ compact = false }: { compact?: boolean }) {
  const open = useContext(SearchContext);
  return (
    <button type="button" className="search-btn" onClick={open} aria-label="Search documentation" aria-haspopup="dialog">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
      {compact ? "Search" : "Search lessons and notes"}
      <kbd>/</kbd>
    </button>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 180);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) return null;
  return (
    <button type="button" className="back-to-top" data-dev={process.env.NODE_ENV === "development" || undefined} aria-label="Back to top" title="Back to top"
      onClick={event => {
        event.currentTarget.closest("main")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20V4m-7 7 7-7 7 7" />
      </svg>
    </button>
  );
}

function Brand({ title, onClick }: { title: string; onClick?: () => void }) {
  return (
    <Link href="/docs" className="brand" onClick={onClick}>
      <NotebookMark />
      <span>{title}</span>
    </Link>
  );
}

function containsPath(n: NavDto, current: string): boolean {
  const href = `/docs/${n.path}`;
  return current === href || current.startsWith(href + "/");
}

function NavItems({ nodes, current, depth, parent }: { nodes: NavDto[]; current: string; depth: number; parent?: NavDto }) {
  const overview = parent && `/docs/${parent.path}`;
  return (
    <ul data-depth={depth}>
      {overview && <li>
        <div className="nav-row">
          <Link href={overview} aria-current={current === overview ? "page" : undefined}
            aria-label={`Overview of ${parent.title}`}>Overview</Link>
        </div>
      </li>}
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
  const hidden = node.visibility !== "public" || node.status !== "published";
  if (!hasKids) return (
    <li><div className="nav-row">
      <Link href={href} aria-current={current === href ? "page" : undefined} data-hidden={hidden}>{label}</Link>
    </div></li>
  );
  return (
    <li>
      <button type="button" className="nav-row nav-toggle" aria-expanded={open}
        data-hidden={hidden} data-active={hold || undefined}
        onClick={() => setManual({ at: current, open: !open })}>
        <span>{label}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
      {open && <NavItems nodes={node.children} current={current} depth={depth + 1} parent={node} />}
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
        <g className="sun"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></g>
        <path className="moon" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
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
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  const openSearch = useCallback(() => {
    opener.current = menu ? menuButton.current : document.activeElement as HTMLElement | null;
    setMenu(false);
    setSearch(true);
  }, [menu]);
  const closeSearch = useCallback(() => {
    setSearch(false);
    opener.current?.focus?.();
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (search) return;
      if (e.key === "Escape" && menu) {
        setMenu(false);
        menuButton.current?.focus();
        return;
      }
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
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
  }, [menu, openSearch, search]);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 861px)");
    const resetMenu = () => setMenu(false);
    desktop.addEventListener("change", resetMenu);
    return () => desktop.removeEventListener("change", resetMenu);
  }, []);

  useEffect(() => {
    const sidebar = document.getElementById("library-nav");
    const link = sidebar?.querySelector('[aria-current="page"]');
    if (!sidebar || !link) return;
    const bounds = sidebar.getBoundingClientRect();
    const active = link.getBoundingClientRect();
    if (active.top < bounds.top || active.bottom > bounds.bottom) {
      sidebar.scrollTop += active.top - bounds.top - bounds.height / 3;
    }
  }, [pathname, menu, tree]);

  const library = pathname === "/docs" || pathname === "/lessons";
  const currentPath = pathname.slice("/docs/".length);
  const chapters = library ? tree : tree.filter(node => sameSubject(currentPath, node.path));
  const subjects = tree.filter(n => n.children.length || n.path.startsWith("subject-"));
  const activeSubject = subjects.find(n => n.id === chapters[0]?.id);
  const tone = library ? undefined : tree.indexOf(chapters[0]) % 3;
  return (
    <div className="docs-frame reader" data-library={library} data-menu={menu}>
      <a className="skip" href="#main">Skip to content</a>
      {!library && <div className="reading-progress" aria-hidden="true" />}
      <header className="library-bar">
        <Brand title={title} />
        <nav aria-label="Library">
          <Link href="/docs" aria-current={pathname === "/docs" ? "page" : undefined}>Warm-up</Link>
          <Link href="/lessons" aria-current={pathname === "/lessons" ? "page" : undefined}>Browse lessons</Link>
          {links.map(l => (
            <a key={l.href + l.label} href={l.href} {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
          ))}
          {role === "admin" && <Link href="/studio">Studio</Link>}
        </nav>
        {(!library || tree.length > 0) && <SearchContext value={openSearch}><LibrarySearch compact /></SearchContext>}
        <ThemeToggle />
      </header>
      <header className="docs-header">
        <Brand title={title} onClick={() => setMenu(false)} />
        <button type="button" className="icon-btn" aria-label="Search documentation" onClick={openSearch}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </button>
        <ThemeToggle />
        <button ref={menuButton} type="button" className="icon-btn" aria-label="Menu" aria-controls="library-nav" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
        </button>
      </header>
      <aside id="library-nav" className="docs-side" aria-label="Documentation" onClick={(e) => (e.target as HTMLElement).closest("a") && setMenu(false)}>
        <nav aria-label="Chapters" data-tone={tone}>
          <div className="nav-row mobile-library">
            <Link href="/docs" aria-current={pathname === "/docs" ? "page" : undefined}>Warm-up</Link>
          </div>
          <div className="nav-row mobile-library">
            <Link href="/lessons" aria-current={pathname === "/lessons" ? "page" : undefined}>Browse lessons</Link>
          </div>
          {!library && subjects.length > 0 ? (
            <label className="subject-switch">
              <span>Subject</span>
              <select value={activeSubject?.path ?? ""} onChange={event => {
                setMenu(false);
                setSearch(false);
                router.push("/docs/" + event.target.value);
              }}>
                {!activeSubject && <option value="" disabled>Choose a subject</option>}
                {subjects.map(n => <option key={n.id} value={n.path}>{semesters.find(s => s.id === n.id)?.label ?? n.title}</option>)}
              </select>
            </label>
          ) : <p className="chapter-label">{library ? "Explore lessons" : "Current note"}</p>}
          {chapters.length ? <NavItems nodes={chapters} current={pathname} depth={0} /> : <p>No pages yet.</p>}
        </nav>
        <div className="side-foot">
          {links.map((l) => (
            <a key={l.href + l.label} href={l.href} {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
          ))}
          {role === "admin" ? <Link href="/studio">Studio</Link> : null}
        </div>
      </aside>
      <button type="button" className="scrim" aria-label="Close menu" tabIndex={-1} onClick={() => setMenu(false)} />
      <main id="main" className="docs-main" tabIndex={-1} inert={menu}>
        {announcement ? <div className="announce" role="note">{announcement}</div> : null}
        <NotebookTree value={tree}><SearchContext value={openSearch}>{children}</SearchContext></NotebookTree>
        <SiteFooter message={footer} />
        {!menu && !search && <BackToTop />}
      </main>
      {search ? <SearchPalette key={pathname} tree={chapters} subject={library ? undefined : currentPath.split("/", 1)[0]} onClose={closeSearch} /> : null}
    </div>
  );
}
