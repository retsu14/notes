"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { NavDto } from "../../../application/dto";
import { studioApi } from "./api";

interface Row { node: NavDto; depth: number; parent: NavDto | null; siblings: NavDto[]; index: number }

function flatten(nodes: NavDto[], depth = 0, parent: NavDto | null = null, out: Row[] = []): Row[] {
  nodes.forEach((node, index) => {
    out.push({ node, depth, parent, siblings: nodes, index });
    flatten(node.children, depth + 1, node, out);
  });
  return out;
}

const STATUS = { draft: "Draft", in_review: "In review", published: "Published" } as const;
const VIS = { public: "Public", members: "Signed-in only", staff: "Staff only" } as const;

export function PageManager() {
  const qc = useQueryClient();
  const tree = useQuery({ queryKey: ["docs", "tree"], queryFn: studioApi.tree });
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState<{ parentId: string | null } | null>(null);
  const rows = useMemo(() => flatten(tree.data ?? []), [tree.data]);

  const refresh = () => qc.invalidateQueries({ queryKey: ["docs"] });
  const move = useMutation({
    mutationFn: (v: { id: string; parentId: string | null; index: number }) => studioApi.move(v.id, v.parentId, v.index),
    onSuccess: refresh,
    onError: (e: Error) => setError(e.message),
  });
  const create = useMutation({
    mutationFn: studioApi.create,
    onSuccess: () => { setAdding(null); void refresh(); },
    onError: (e: Error) => setError(e.message),
  });
  const remove = useMutation({
    mutationFn: studioApi.remove,
    onSuccess: refresh,
    onError: (e: Error) => setError(e.message),
  });

  const go = (r: Row, kind: "up" | "down" | "in" | "out") => {
    setError(null);
    const parentId = r.parent?.id ?? null;
    if (kind === "up") move.mutate({ id: r.node.id, parentId, index: r.index - 1 });
    if (kind === "down") move.mutate({ id: r.node.id, parentId, index: r.index + 1 });
    if (kind === "in") {
      const prev = r.siblings[r.index - 1];
      if (prev) move.mutate({ id: r.node.id, parentId: prev.id, index: prev.children.length });
    }
    if (kind === "out" && r.parent) {
      const gp = rows.find((x) => x.node.id === r.parent!.id);
      move.mutate({ id: r.node.id, parentId: gp?.parent?.id ?? null, index: (gp?.index ?? 0) + 1 });
    }
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h1>Pages</h1>
          <p className="lead">Everything in the documentation, in reading order. Drafts and hidden pages are listed here too.</p>
        </div>
        <button className="btn primary" onClick={() => setAdding({ parentId: null })}>New page</button>
      </div>
      {error ? <p role="alert" className="alert">{error}</p> : null}
      {adding ? (
        <form
          className="panel"
          style={{ padding: 14, marginBottom: 16, display: "flex", gap: 8, flexWrap: "wrap", alignItems: "end" }}
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            setError(null);
            create.mutate({ title: String(f.get("title")), parentId: adding.parentId });
          }}
        >
          <label className="field" style={{ margin: 0, flex: 1, minWidth: 220 }}>
            <span>{adding.parentId ? "Title of the new sub-page" : "Title of the new page"}</span>
            <input name="title" required autoFocus maxLength={160} />
          </label>
          <button className="btn primary" disabled={create.isPending}>Create draft</button>
          <button type="button" className="btn" onClick={() => setAdding(null)}>Cancel</button>
        </form>
      ) : null}
      {tree.isPending ? <p className="muted">Loading…</p> : null}
      {tree.isError ? <p role="alert" className="alert">Could not load the pages.</p> : null}
      {tree.data && rows.length === 0 ? (
        <div className="empty-state"><p>No pages yet. Create the first one.</p></div>
      ) : null}
      {rows.length ? (
        <div className="panel" role="tree" aria-label="Pages">
          {rows.map((r) => (
            <div key={r.node.id} className="tree-row" role="treeitem" aria-selected={false} aria-level={r.depth + 1} style={{ paddingLeft: 10 + r.depth * 22 }}>
              <span className={`dot ${r.node.status}`} title={STATUS[r.node.status]} />
              <Link className="title" href={`/studio/pages/${r.node.id}`}>{r.node.title}</Link>
              <span className="tag">{STATUS[r.node.status]}{r.node.visibility !== "public" ? ` · ${VIS[r.node.visibility]}` : ""}</span>
              <span className="acts">
                <button aria-label={`Move ${r.node.title} up`} title="Move up" disabled={r.index === 0 || move.isPending} onClick={() => go(r, "up")}>↑</button>
                <button aria-label={`Move ${r.node.title} down`} title="Move down" disabled={r.index === r.siblings.length - 1 || move.isPending} onClick={() => go(r, "down")}>↓</button>
                <button aria-label={`Nest ${r.node.title} under the page above`} title="Nest under previous page" disabled={r.index === 0 || move.isPending} onClick={() => go(r, "in")}>→</button>
                <button aria-label={`Move ${r.node.title} out one level`} title="Move out one level" disabled={!r.parent || move.isPending} onClick={() => go(r, "out")}>←</button>
                <button aria-label={`Add a sub-page to ${r.node.title}`} title="Add sub-page" onClick={() => setAdding({ parentId: r.node.id })}>+</button>
                <button
                  aria-label={`Delete ${r.node.title}`}
                  title={r.node.children.length ? "Move or delete the sub-pages first" : "Delete"}
                  disabled={r.node.children.length > 0 || remove.isPending}
                  onClick={() => {
                    if (window.confirm(`Delete "${r.node.title}"? Its saved versions are deleted with it and this cannot be undone.`)) remove.mutate(r.node.id);
                  }}
                >×</button>
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </>
  );
}
