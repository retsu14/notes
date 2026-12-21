"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PageDto } from "../../../application/dto";
import type { Block } from "../../../domain/blocks";
import { studioApi, type PageEdit } from "./api";

// BlockNote is large; load it only when an editor is opened.
const BlockEditor = dynamic(() => import("./block-editor"), { ssr: false, loading: () => <p className="muted" style={{ padding: 16 }}>Loading editor…</p> });

type Save = "saved" | "dirty" | "saving" | "error";

function Editor({ initial, feedback }: { initial: PageDto; feedback: { helpful: number; notHelpful: number } }) {
  const qc = useQueryClient();
  const [page, setPage] = useState(initial);
  const [title, setTitle] = useState(initial.title);
  const [summary, setSummary] = useState(initial.summary);
  const [slug, setSlug] = useState(initial.slug);
  const [visibility, setVisibility] = useState<string>(initial.visibility);
  const [save, setSave] = useState<Save>("saved");
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const pending = useRef<PageEdit>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inflight = useRef(false);
  const revisions = useQuery({ queryKey: ["docs", "revisions", page.id], queryFn: () => studioApi.revisions(page.id) });

  const flushRef = useRef<(extra?: PageEdit) => Promise<PageDto | null>>(async () => null);
  const flush = useCallback(
    async (extra: PageEdit = {}): Promise<PageDto | null> => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      if (inflight.current) {
        // A save is running; retry shortly so edits made meanwhile are not lost.
        timer.current = setTimeout(() => void flushRef.current(extra), 400);
        pending.current = { ...pending.current, ...extra };
        return null;
      }
      const edit = { ...pending.current, ...extra };
      pending.current = {};
      if (Object.keys(edit).filter((k) => k !== "saveVersion" && k !== "note").length === 0) return null;
      inflight.current = true;
      setSave("saving");
      try {
        const updated = await studioApi.update(page.id, edit);
        setPage(updated);
        setSlug(updated.slug);
        setError(null);
        setSave(Object.keys(pending.current).length ? "dirty" : "saved");
        void qc.invalidateQueries({ queryKey: ["docs", "tree"] });
        if (edit.saveVersion) void qc.invalidateQueries({ queryKey: ["docs", "revisions", page.id] });
        return updated;
      } catch (e) {
        pending.current = { ...edit, ...pending.current };
        setError((e as Error).message);
        setSave("error");
        return null;
      } finally {
        inflight.current = false;
      }
    },
    [page.id, qc],
  );

  useEffect(() => {
    flushRef.current = flush;
  });

  const queue = useCallback(
    (patch: PageEdit) => {
      pending.current = { ...pending.current, ...patch };
      setSave("dirty");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => void flushRef.current(), 1500);
    },
    [],
  );

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (Object.keys(pending.current).length) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const status = useMutation({
    mutationFn: async (s: string) => {
      await flush();
      return studioApi.setStatus(page.id, s);
    },
    onSuccess: (p) => { setPage(p); flash(p.status === "published" ? "Published" : p.status === "draft" ? "Moved back to draft" : "Sent for review"); void qc.invalidateQueries({ queryKey: ["docs"] }); },
    onError: (e: Error) => { setError(e.message); setSave("error"); },
  });
  const restore = useMutation({
    mutationFn: (rid: string) => studioApi.restore(page.id, rid),
    onSuccess: () => { window.location.reload(); },
    onError: (e: Error) => setError(e.message),
  });

  const label = { saved: "All changes saved", dirty: "Unsaved changes…", saving: "Saving…", error: "Not saved" }[save];
  const published = page.status === "published";

  return (
    <>
      <p className="muted" style={{ margin: "0 0 12px", fontSize: 14 }}><Link href="/studio">Pages</Link> / {page.title}</p>
      <div className="savebar">
        <span className="savestate" role="status">{label}</span>
        <button className="btn" onClick={() => void flush({ saveVersion: true, note: "Saved version" }).then((p) => p && flash("Version saved"))}>Save version</button>
        {published ? (
          <>
            <Link className="btn" href={`/docs/${page.path}`} target="_blank">View page</Link>
            <button className="btn" disabled={status.isPending} onClick={() => status.mutate("draft")}>Unpublish</button>
          </>
        ) : (
          <>
            {page.status === "draft" ? <button className="btn" disabled={status.isPending} onClick={() => status.mutate("in_review")}>Send for review</button> : null}
            <button className="btn primary" disabled={status.isPending} onClick={() => status.mutate("published")}>Publish</button>
          </>
        )}
      </div>
      {error ? <p role="alert" className="alert">{error}</p> : null}
      <div className="editor-grid">
        <div>
          <input className="editor-title" aria-label="Page title" value={title} maxLength={160} placeholder="Untitled" onChange={(e) => { setTitle(e.target.value); queue({ title: e.target.value }); }} />
          <textarea className="editor-summary" aria-label="Short summary" rows={2} maxLength={300} placeholder="A one or two sentence summary (shown in search and on the home page)" value={summary} onChange={(e) => { setSummary(e.target.value); queue({ summary: e.target.value }); }} />
          <div className="editor-box">
            <BlockEditor initial={initial.content} onChange={(blocks: Block[]) => queue({ content: blocks })} />
          </div>
        </div>
        <aside>
          <div className="side-card">
            <h2>Page settings</h2>
            <label className="field">
              <span>Address</span>
              <input value={slug} onChange={(e) => setSlug(e.target.value)} onBlur={() => slug !== page.slug && queue({ slug })} />
              <small>/docs/{page.path}</small>
            </label>
            <label className="field">
              <span>Who can see it</span>
              <select value={visibility} onChange={(e) => { setVisibility(e.target.value); queue({ visibility: e.target.value }); }}>
                <option value="public">Everyone</option>
                <option value="members">Signed-in people only</option>
                <option value="staff">Staff only</option>
              </select>
            </label>
            <p className="muted" style={{ margin: 0 }}>Status: <strong style={{ color: "var(--fg)" }}>{page.status === "in_review" ? "In review" : page.status === "draft" ? "Draft" : "Published"}</strong></p>
            <p className="muted" style={{ margin: "4px 0 0" }}>Feedback: {feedback.helpful} helpful, {feedback.notHelpful} not helpful</p>
          </div>
          <div className="side-card">
            <h2>Saved versions</h2>
            {revisions.data?.length ? revisions.data.map((r) => (
              <div className="rev-row" key={r.id}>
                <span>{r.createdAt.slice(0, 16).replace("T", " ")}<br /><span className="muted">{r.note}</span></span>
                <button className="btn-ghost" disabled={restore.isPending} onClick={() => { if (window.confirm(`Restore the version from ${r.createdAt.slice(0, 16).replace("T", " ")}? The current text is saved as a version first.`)) restore.mutate(r.id); }}>Restore</button>
              </div>
            )) : <p className="muted" style={{ margin: 0 }}>None yet. Publishing or &ldquo;Save version&rdquo; adds one.</p>}
          </div>
        </aside>
      </div>
      {toast ? <div className="toast" role="status">{toast}</div> : null}
    </>
  );
}

export function PageEditor({ id }: { id: string }) {
  const q = useQuery({ queryKey: ["docs", "page", id], queryFn: () => studioApi.page(id), staleTime: 0, gcTime: 0, refetchOnWindowFocus: false });
  if (q.isPending) return <p className="muted">Loading…</p>;
  if (q.isError) return <p role="alert" className="alert">This page could not be loaded. It may have been deleted. <Link href="/studio">Back to pages</Link></p>;
  return <Editor initial={q.data.page} feedback={q.data.feedback} />;
}
