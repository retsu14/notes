"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import type { PageDto } from "../../../application/dto";
import type { Block } from "../../../domain/blocks";
import { Icon, LeaveGuard, StudioLink, StudioSkeleton } from "./studio-ui";
import { studioApi, type PageEdit } from "./api";

// BlockNote is large; load it only when an editor is opened.
const BlockEditor = dynamic(() => import("./block-editor"), { ssr: false, loading: () => <StudioSkeleton kind="body" /> });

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
  const guardRef = useContext(LeaveGuard);
  const inflight = useRef<Promise<boolean> | null>(null);
  const revisions = useQuery({ queryKey: ["docs", "revisions", page.id], queryFn: () => studioApi.revisions(page.id) });

  const flush = useCallback(async (extra: PageEdit = {}): Promise<boolean> => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    while (inflight.current) {
      if (!await inflight.current) return false;
    }
    while (Object.keys(pending.current).length) {
      const edit = { ...pending.current, ...extra };
      pending.current = {};
      setSave("saving");
      const job = studioApi.update(page.id, edit).then(updated => {
        setPage(updated);
        if (edit.slug) setSlug(old => old === edit.slug ? updated.slug : old);
        setError(null);
        void qc.invalidateQueries({ queryKey: ["docs", "tree"] });
        if (edit.saveVersion) void qc.invalidateQueries({ queryKey: ["docs", "revisions", page.id] });
        return true;
      }).catch((e: Error) => {
        pending.current = { ...edit, ...pending.current };
        setError(e.message);
        setSave("error");
        return false;
      }).finally(() => { inflight.current = null; });
      inflight.current = job;
      if (!await job) return false;
    }
    setSave("saved");
    return true;
  }, [page.id, qc]);

  useEffect(() => {
    if (!guardRef) return;
    guardRef.current = flush;
    return () => { guardRef.current = null; };
  }, [guardRef, flush]);

  const queue = useCallback(
    (patch: PageEdit) => {
      pending.current = { ...pending.current, ...patch };
      setSave("dirty");
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => void flush(), 1200);
    },
    [flush],
  );

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (Object.keys(pending.current).length || inflight.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  useEffect(() => () => {
    // Browser history can leave the editor without following a Studio link.
    if (timer.current) void flush();
  }, [flush]);

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const status = useMutation({
    mutationFn: async (s: string) => {
      if (!await flush()) throw new Error("Save your changes before changing publication status.");
      return studioApi.setStatus(page.id, s);
    },
    onSuccess: (p) => { setPage(p); flash(p.status === "published" ? "Published" : p.status === "draft" ? "Moved back to draft" : "Sent for review"); void qc.invalidateQueries({ queryKey: ["docs"] }); },
    onError: (e: Error) => { setError(e.message); setSave("error"); },
  });
  const restore = useMutation({
    mutationFn: async (rid: string) => {
      if (!await flush()) throw new Error("Save your changes before restoring a version.");
      return studioApi.restore(page.id, rid);
    },
    onSuccess: () => { window.location.reload(); },
    onError: (e: Error) => setError(e.message),
  });

  const label = { saved: "All changes saved", dirty: "Unsaved changes…", saving: "Saving…", error: "Not saved" }[save];
  const published = page.status === "published";

  return (
    <>
      <StudioLink className="return-lessons" href="/studio"><Icon name="back" size={16}/>Organizer</StudioLink>
      <div className="savebar">
        <span className="savestate" role="status" data-save={save}>{save === "saved" && <Icon name="check" size={16}/>}{label}</span>
        <button className="btn" disabled={save === "saved" || save === "saving"} onClick={() => void flush({ saveVersion: true, note: "Saved version" }).then(ok => { if (ok) flash("Saved"); })}>{save === "error" ? "Retry save" : "Save version"}</button>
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
        <div className="writing-sheet">
          <div className="writing-intro">
            <input className="editor-title" aria-label="Page title" value={title} maxLength={160} placeholder="Untitled" onChange={(e) => { setTitle(e.target.value); queue({ title: e.target.value }); }} />
            <textarea className="editor-summary" aria-label="Short summary" rows={2} maxLength={300} placeholder="Add a short summary for readers…" value={summary} onChange={(e) => { setSummary(e.target.value); queue({ summary: e.target.value }); }} />
          </div>
          <div className="editor-box">
            <BlockEditor initial={initial.content} onChange={(blocks: Block[]) => queue({ content: blocks })} />
          </div>
        </div>
        <aside>
          <div className="side-card">
            <h2><Icon name="settings" size={17}/>Page settings</h2>
            <label className="field">
              <span>Address</span>
              <input value={slug} onChange={(e) => { setSlug(e.target.value); queue({ slug: e.target.value }); }} />
              <small>/docs/{page.path}</small>
              {/^(unit|subject)-/.test(initial.slug) && <small>Keep the address prefix so Studio can recognize this section when empty.</small>}
            </label>
            <label className="field">
              <span>Who can see it</span>
              <select value={visibility} onChange={(e) => { setVisibility(e.target.value); queue({ visibility: e.target.value }); }}>
                <option value="public">Everyone</option>
                <option value="members">Signed-in people only</option>
                <option value="staff">Only me</option>
              </select>
            </label>
            <p className="muted" style={{ margin: 0 }}>Status: <strong style={{ color: "var(--text)" }}>{page.status === "in_review" ? "In review" : page.status === "draft" ? "Draft" : "Published"}</strong></p>
            <p className="muted" style={{ margin: "4px 0 0" }}>Feedback: {feedback.helpful} helpful, {feedback.notHelpful} not helpful</p>
          </div>
          <div className="side-card">
            <h2><Icon name="history" size={17}/>Version history</h2>
            {revisions.isPending ? <StudioSkeleton kind="history" /> : revisions.isError ? <p role="alert">Could not load versions.</p> : revisions.data?.length ? revisions.data.map((r) => (
              <div className="rev-row" key={r.id}>
                <span><strong>{r.note || "Version " + r.version}</strong><br /><time className="muted" dateTime={r.createdAt}>{new Date(r.createdAt).toLocaleString("en", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</time></span>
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
  if (q.isPending) return <StudioSkeleton kind="editor" />;
  if (q.isError) return <p role="alert" className="alert">This page could not be loaded. It may have been deleted. <Link href="/studio">Back to pages</Link></p>;
  return <Editor key={id} initial={q.data.page} feedback={q.data.feedback} />;
}
