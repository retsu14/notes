"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { NavDto } from "../../../application/dto";
import type { SearchResultDto } from "../../../application/reading";

function flatten(nodes: NavDto[], out: NavDto[] = []): NavDto[] {
  for (const n of nodes) {
    out.push(n);
    flatten(n.children, out);
  }
  return out;
}

export function SearchPalette({ tree, onClose }: { tree: NavDto[]; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<SearchResultDto[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const suggestions = useMemo(
    () => flatten(tree).slice(0, 8).map((n) => ({ id: n.id, title: n.title, path: n.path, snippet: n.summary })),
    [tree],
  );

  useEffect(() => input.current?.focus(), []);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) return;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/v1/docs/search?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error("search failed");
        setResults(((await res.json()) as { results: SearchResultDto[] }).results);
        setFailed(false);
        setSel(0);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setFailed(true);
      }
    }, 160);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  const active = q.trim().length >= 2;
  const list = active && results ? results : suggestions;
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
        aria-label="Search documentation"
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
          else if (e.key === "Enter" && list[sel]) go(list[sel].path);
          else if (e.key === "Tab") { e.preventDefault(); input.current?.focus(); }
        }}
      >
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search documentation"
          aria-label="Search documentation"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={list[sel] ? `palette-${list[sel].id}` : undefined}
          autoComplete="off"
        />
        <ul id="palette-list" role="listbox">
          {list.map((r, i) => (
            <li key={r.id} id={`palette-${r.id}`} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => go(r.path)}>
              <strong>{r.title}</strong>
              {r.snippet ? <span>{r.snippet}</span> : null}
            </li>
          ))}
          {active && results && results.length === 0 ? <li className="empty">Nothing found for &ldquo;{q.trim()}&rdquo;. Try a shorter or different word.</li> : null}
          {active && failed ? <li className="empty" role="alert">Search is not working right now. Browse the menu instead.</li> : null}
        </ul>
        <p className="hint"><kbd>Up</kbd> <kbd>Down</kbd> to move, <kbd>Enter</kbd> to open, <kbd>Esc</kbd> to close</p>
      </div>
    </div>
  );
}
