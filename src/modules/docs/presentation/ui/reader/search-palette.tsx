"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { NavDto } from "../../../application/dto";
import type { SearchResultDto } from "../../../application/reading";
import { SearchSkeleton } from "./skeletons";

function flatten(nodes: NavDto[], out: NavDto[] = []): NavDto[] {
  for (const n of nodes) {
    out.push(n);
    flatten(n.children, out);
  }
  return out;
}

export function SearchPalette({ tree, subject, onClose }: { tree: NavDto[]; subject?: string; onClose: () => void }) {
  const router = useRouter();
  const label = subject ? "Search " + (tree[0]?.title ?? "this subject") : "Search documentation";
  const [q, setQ] = useState("");
  const [results, setResults] = useState<SearchResultDto[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const pages = useMemo(() => flatten(tree), [tree]);
  const term = q.trim().toLowerCase();
  const suggestions = useMemo(() => pages
    .filter(n => n.title.toLowerCase().includes(term))
    .slice(0, 8)
    .map(n => ({ id: n.id, title: n.title, path: n.path, snippet: n.summary })), [pages, term]);

  useEffect(() => input.current?.focus(), []);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) return;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ q: term });
        if (subject) params.set("subject", subject);
        const res = await fetch(`/api/v1/docs/search?${params}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error("search failed");
        const data = await res.json() as { results: SearchResultDto[] };
        if (ctrl.signal.aborted) return;
        setResults(data.results);
        setFailed(false);
        setSel(0);
      } catch (e) {
        if (!ctrl.signal.aborted && (e as Error).name !== "AbortError") setFailed(true);
      }
    }, 160);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q, subject]);

  const active = q.trim().length >= 2;
  const pending = active && !results && !failed;
  const list = active && results ? results : suggestions;
  const selected = list[sel]?.id;
  useEffect(() => {
    if (selected) document.getElementById(`palette-${selected}`)?.scrollIntoView({ block: "nearest" });
  }, [selected]);
  const go = (path: string) => {
    onClose();
    router.push(`/docs/${path}`);
  };

  return (
    <div className="palette-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.max(0, Math.min(s + 1, list.length - 1))); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
          else if (e.key === "Enter" && e.target === input.current && list[sel]) go(list[sel].path);
          else if (e.key === "Tab") {
            e.preventDefault();
            (e.target === input.current ? close : input).current?.focus();
          }
        }}
      >
        <button className="icon-btn" type="button" ref={close} aria-label="Close search" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m5 5 14 14M5 19 19 5" />
          </svg>
        </button>
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setResults(null);
            setFailed(false);
            setSel(0);
          }}
          placeholder={label}
          aria-label={label}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={list[sel] ? `palette-${list[sel].id}` : undefined}
          autoComplete="off"
        />
        <ul id="palette-list" role="listbox" aria-label="Lessons" aria-busy={pending}>
          {list.map((r, i) => (
            <li key={r.id} id={`palette-${r.id}`} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => go(r.path)}>
              <strong>{r.title}</strong>
              {r.snippet ? <span>{r.snippet}</span> : null}
            </li>
          ))}
        </ul>
        {pending && <SearchSkeleton />}
        {active && results && results.length === 0 ? <p className="empty" role="status">Nothing found for &ldquo;{q.trim()}&rdquo;. Try a shorter or different word.</p> : null}
        {active && failed ? <p className="empty" role="alert">Search is not working right now. Browse the menu instead.</p> : null}
        <p className="hint" aria-live="polite">
          {pending ? "Searching lesson content…" :
            <><kbd>Up</kbd> <kbd>Down</kbd> to move, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close</>}
        </p>
      </div>
    </div>
  );
}
