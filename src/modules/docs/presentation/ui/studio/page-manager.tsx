"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { NightOwl } from "../reader/night-owl";
import Link from "next/link";
import { Icon, StudioSkeleton } from "./studio-ui";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { semesters } from "../../../application/courses/types";
import type { NavDto } from "../../../application/dto";
import { studioApi } from "./api";
import { type draft, kinds, outline, types, type Kind, type Row } from "./organizer";
import { useOutlineDrag } from "./use-outline-drag";
import { OrganizeDialog, type Task } from "./organize-dialog";

const STATUS = { draft: "Draft", in_review: "In review", published: "Published" } as const;
const VIS = { public: "Public", members: "Signed-in only", staff: "Only me" } as const;

export function PageManager({ importAction }: { importAction: (slug: string) => Promise<string> }) {
  const router = useRouter();
  const [undo, setUndo] = useState<{ id: string; parentId: string | null; index: number; title: string } | null>(null);
  const [filter, setFilter] = useState<"all" | NavDto["status"]>("all");
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const qc = useQueryClient();
  const tree = useQuery({ queryKey: ["docs", "tree"], queryFn: studioApi.tree });
  const [error, setError] = useState<string | null>(null);
  const [task, setTask] = useState<Task | null>(null);
  const [view, setView] = useState<Kind | "all">("all");
  const [subject, setSubject] = useState("");
  function open(t: Task | null) { setError(null); setTask(t); }
  const rows = useMemo(() => outline(tree.data ?? []), [tree.data]);

  const browsing = view === "all" && filter === "all" && !query.trim();
  const hidden = new Set<string>();
  const scoped = rows.filter(r => (view === "all" || r.kind === view) && (!subject || r.subjectId === subject));
  const visible = scoped.filter(({node, parent, trail}) => {
    if (browsing && parent && (collapsed.has(parent.id) || hidden.has(parent.id))) {
      hidden.add(node.id);
      return false;
    }
    return (filter === "all" || node.status === filter) &&
      (trail + " " + node.title).toLowerCase().includes(query.trim().toLowerCase());
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ["docs"] });
  const courseImport = useMutation({
    mutationFn: importAction,
    retry: false,
    onSuccess: async id => {
      await refresh();
      router.push("/studio/pages/" + id);
    },
  });
  const courses = semesters.filter(s => !rows.some(({ node }) =>
    node.path === s.slug || node.id === s.id));
  const move = useMutation({
    mutationFn: (v: { id: string; parentId: string | null; index: number; previous?: typeof undo }) =>
      studioApi.move(v.id, v.parentId, v.index),
    onSuccess: async (_, v) => {
      await refresh();
      if (v.previous) setUndo(v.previous);
      else setUndo(null);
      if (v.parentId) setCollapsed(old => {
        const next = new Set(old);
        next.delete(v.parentId!);
        return next;
      });
      if (task) {
        open(null);
        setSubject(""); setFilter("all"); setQuery(""); setCollapsed(new Set());
        setView("all");
        requestAnimationFrame(() => document.getElementById("item-" + v.id)?.focus());
      }
    },
    onError: (e: Error) => setError(e.message),
  });
  const create = useMutation({
    mutationFn: ({ data }: { kind: Kind; data: ReturnType<typeof draft> }) => studioApi.create(data),
    onSuccess: async (page, { kind }) => {
      await refresh();
      open(null);
      setUndo(null);
      if (kind === "unit" || kind === "subject") {
        setCollapsed(new Set()); setView("all"); setSubject(""); setFilter("all"); setQuery("");
        requestAnimationFrame(() => document.getElementById("item-" + page.id)?.focus());
      } else router.push("/studio/pages/" + page.id);
    },
    onError: (e: Error) => setError(e.message),
  });
  const remove = useMutation({
    mutationFn: studioApi.remove,
    onSuccess: () => { setUndo(null); return refresh(); },
    onError: (e: Error) => setError(e.message),
  });

  const { preview, start } = useOutlineDrag(rows, target => {
    const from = rows.find(r => r.node.id === target.move.id);
    if (!from || move.isPending) return;
    setError(null);
    move.mutate({ ...target.move, previous: {
      id: from.node.id, parentId: from.parent?.id ?? null, index: from.index, title: from.node.title,
    } });
  });

  const go = (r: Row, delta: number) => {
    setError(null);
    move.mutate({ id: r.node.id, parentId: r.parent?.id ?? null, index: r.index + delta });
  };

  if (tree.isPending) return <StudioSkeleton />;
  return (
    <>
      <header className="studio-heading desk-heading">
        <NightOwl className="desk-owl" />
        <h1>My notebook</h1>
        <button type="button" className="btn primary" onClick={() => open({
          kind: view === "all" ? (rows.some(r => r.kind === "subject") ? "lesson" : "subject") : view,
          parentId: subject,
        })}><Icon name="add" />{view === "all" ? "Create new" : "New " + types[view].name.toLowerCase()}</button>
      </header>
      {tree.data && courses.length > 0 && <details className="course-import">
        <summary>Import a teaching course for editing</summary>
        <p>These courses are already public. Importing saves 8 units and 18 lessons in Studio with their current links. Unpublish the imported subject to hide it. Deleting the entire subject restores the bundled edition.</p>
        {courses.map(({ slug: key }) => <div key={key}>
          <Link href={`/docs/${key}`}>Preview Information Management {key.slice(-1)}</Link>
          <button type="button" className="btn" disabled={courseImport.isPending || move.isPending}
            onClick={() => {
              if (window.confirm(`Import ${key.toUpperCase()} as 27 published pages for editing? Existing pages will not be replaced.`)) courseImport.mutate(key);
            }}>
            {courseImport.isPending && courseImport.variables === key ? "Importing…" : "Import " + key.toUpperCase()}
          </button>
        </div>)}
        {courseImport.isError && <p role="alert">Import did not finish. Refresh Studio to check for an existing course before retrying.</p>}
      </details>}
      <div className="desk-tabs" role="group" aria-label="Notebook views">
        {(["all", ...kinds] as const).map(k => <button key={k} aria-pressed={view === k} onClick={() => {
          setView(k); setQuery(""); setFilter("all"); setSubject(""); setError(null);
        }}>
          <Icon name={k === "all" ? "pages" : types[k].icon} size={17}/>
          {k === "all" ? "Outline" : k === "note" ? <><span className="personal-label">Personal notes</span><span className="short-label">Notes</span></> : types[k].plural}
          <span className="desk-count">{k === "all" ? rows.length : rows.filter(r => r.kind === k).length}</span>
        </button>)}
      </div>
      <div className="lesson-tools desk-filters">
        <label><Icon name="search" /><input type="search" placeholder="Search by title or subject" aria-label="Search notebook" value={query} onChange={e => setQuery(e.target.value)} /></label>
        {view !== "note" && view !== "subject" && <select aria-label="Filter by subject" value={subject} onChange={e => setSubject(e.target.value)}>
          <option value="">All subjects</option>
          {rows.filter(r => r.kind === "subject").map(r => <option key={r.node.id} value={r.node.id}>{r.node.title}</option>)}
        </select>}
        <select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value as typeof filter)}>
          <option value="all">All statuses</option>
          <option value="published">Published</option><option value="draft">Drafts</option><option value="in_review">In review</option>
        </select>
      </div>
      {error && !task && <p role="alert" className="alert move-error">{error}</p>}
      {task && <OrganizeDialog task={task} rows={rows} close={() => open(null)} error={error}
        busy={create.isPending || move.isPending} create={create.mutate} move={move.mutate} />}
      {tree.isError ? <p role="alert" className="alert">Could not load the pages.</p> : null}
      {tree.data && !visible.length && <section className="studio-empty">
        <Icon name="book" size={36} />
        <h2>{filter !== "all" || query || subject ? "No matching pages" : view === "all" ? "Start your notebook" : "No " + types[view].plural.toLowerCase() + " yet"}</h2>
        {filter !== "all" || query || subject ? <button className="btn" onClick={() => { setQuery(""); setFilter("all"); setSubject(""); }}>Clear filters</button> :
          <p>{view === "note" ? "Personal notes start as private drafts." : "Start with a subject, then add units and lessons as you teach."}</p>}
      </section>}
      {browsing && visible.length > 0 && <p className="drag-guide" role="status">
        {move.isPending ? "Saving order…" : "Drag to reorder or drop inside a subject or unit. Moving to a different parent changes the page address."}
      </p>}
      {undo && !move.isPending && <div className="move-undo" role="status">
        <span>Moved “{undo.title}”</span>
        <button onClick={() => {
          setError(null);
          move.mutate({ id: undo.id, parentId: undo.parentId, index: undo.index });
        }}>Undo</button>
        <button aria-label="Dismiss move notification" onClick={() => setUndo(null)}>×</button>
      </div>}
      {preview && <div className="drop-hint" style={{left: Math.max(8,Math.min(preview.x + 12, window.innerWidth - 244)), top: Math.max(6,preview.y - 58)}}>
        {preview.target?.label ?? "Choose a different position"}
      </div>}
      {visible.length > 0 && <section className="lesson-list" aria-label="Notebook pages">
        <div className="lesson-line lesson-labels" aria-hidden="true">
          <span>Title</span><span>Status</span><span>Last edited</span>
        </div>
        {visible.map(r => {
          const n = r.node;
          const folder = n.children.length > 0;
          const container = r.kind === "unit" || r.kind === "subject";
          const label = STATUS[n.status];
          const menu = "actions-" + n.id;
          return (
            <div className="lesson-line" key={n.id} data-row={n.id} data-kind={r.kind}
              data-dragging={preview?.source === n.id || undefined}
              data-drop={preview?.target?.target === n.id ? preview.target.zone : undefined}>
              {browsing && <button className="outline-grip" disabled={move.isPending || remove.isPending}
                aria-label={`Reorder ${n.title}`} title="Drag to move or press Enter for actions"
                onPointerDown={e => start(e,r)}
                onClick={e => { if (!e.detail) document.getElementById("menu-" + n.id)?.click(); }}>
                <svg viewBox="0 0 16 24" width="16" height="24" fill="currentColor" aria-hidden="true">
                  {[5,11].map(cx => [6,12,18].map(cy => <circle key={cx + "-" + cy} cx={cx} cy={cy} r="1.6"/>))}
                </svg>
              </button>}
              <div className="lesson-name" style={{ "--level": browsing ? Math.min(r.depth, 4) : 0 } as React.CSSProperties}>
                {folder && browsing ? <button className="collapse-lesson" aria-label={`Toggle ${n.title}`} aria-expanded={!collapsed.has(n.id)} onClick={() => {
                  const next = new Set(collapsed);
                  if (next.has(n.id)) next.delete(n.id); else next.add(n.id);
                  setCollapsed(next);
                }}><Icon name="down" size={16}/></button> : <span className="lesson-indent" />}
                <Icon name={types[r.kind].icon} />
                <div className="item-name">
                  <Link id={"item-" + n.id} href={`/studio/pages/${n.id}`}>{n.title}</Link>
                  <span>{types[r.kind].name}{!browsing && r.trail && " · " + r.trail}{folder && " · " + n.children.length + " inside"}</span>
                </div>
              </div>
              <div className="lesson-status"><span data-status={n.status}>{label}</span>{n.visibility !== "public" && <small>{VIS[n.visibility]}</small>}</div>
              <time dateTime={n.updatedAt}>{new Date(n.updatedAt).toLocaleDateString("en", {month:"short", day:"numeric", year:"numeric"})}</time>
              <div className="row-actions">
                {container && <button className="row-add" aria-label={`Add under ${n.title}`} title="Add inside" onClick={() => open({kind:r.kind === "subject" ? "unit" : "lesson",parentId:n.id})}><Icon name="add" size={17}/></button>}
                <button id={"menu-" + n.id} popoverTarget={menu} aria-label={`Actions for ${n.title}`} onClick={e => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const el = document.getElementById(menu)!;
                  el.style.top = Math.max(8, Math.min(rect.bottom + 5, window.innerHeight - 284)) + "px";
                  el.style.right = Math.max(8, window.innerWidth - rect.right) + "px";
                }}><Icon name="more" /></button>
                <div id={menu} popover="auto" className="lesson-actions" onClick={e => { if ((e.target as Element).closest("button")) e.currentTarget.hidePopover(); }}>
                  {!container && <button onClick={() => open({kind:r.kind === "note" ? "unit" : "lesson",parentId:n.id,inside:r})}>
                    {r.kind === "note" ? "Start a subject here" : "Start a unit here"}
                  </button>}
                  {r.kind === "subject" && <button onClick={() => open({kind:"unit",parentId:n.id})}>Add unit</button>}
                  {container && <button onClick={() => open({kind:"lesson",parentId:n.id})}>Add lesson</button>}
                  {r.kind !== "subject" && <button onClick={() => open({kind:r.kind, moving:r, parentId:r.parent?.id})}>Move to…</button>}
                  <button disabled={!r.index || move.isPending} onClick={() => go(r,-1)}>Move up</button>
                  <button disabled={r.index === r.siblings.length - 1 || move.isPending} onClick={() => go(r,1)}>Move down</button>
                  <button className="delete-lesson" title={folder ? "Move the nested lessons first" : "Delete"} disabled={folder || remove.isPending || move.isPending}
                    onClick={() => { if (window.confirm(`Delete "${n.title}"? Its saved versions are deleted with it and this cannot be undone.`)) remove.mutate(n.id); }}>Delete</button>
                </div>
              </div>
            </div>
          );
        })}
      </section>}
    </>
  );
}
