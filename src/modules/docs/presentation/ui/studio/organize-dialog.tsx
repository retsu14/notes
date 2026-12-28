"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { destinations, draft, kinds, types, type Kind, type Row } from "./organizer";
import { Icon } from "./studio-ui";

export type Task = { kind: Kind; parentId?: string; moving?: Row; inside?: Row };

export function OrganizeDialog({ task, rows, close, busy, error, create, move }: {
  task: Task; rows: Row[]; close: () => void; busy: boolean; error: string | null;
  create: (v: { kind: Kind; data: ReturnType<typeof draft> }) => void;
  move: (v: { id: string; parentId: string | null; index: number }) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { moving } = task;
  const [kind, setKind] = useState(task.kind);
  const [title, setTitle] = useState("");
  const [parent, setParent] = useState(task.parentId ?? "");
  const choices = destinations(rows, kind, moving);
  if (task.inside && (kind === "lesson" || (kind === "unit" && task.inside.kind === "note"))) choices.unshift(task.inside);
  const nested = kind === "unit" || kind === "lesson";
  const target = nested ? choices.find(r => r.node.id === parent) ?? choices[0] : undefined;
  const parentId = target?.node.id ?? null;
  const invalid = (nested && !target) || (!!moving && (moving.parent?.id ?? null) === parentId);
  const data = draft(kind, title, parentId, rows);
  const name = types[kind].name.toLowerCase();
  // Close before React removes the dialog so the browser can restore focus.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, []);

  return <dialog ref={ref} className="organize-dialog" aria-labelledby="task-title"
    onCancel={e => { e.preventDefault(); if (!busy) close(); }}>
    <form onSubmit={e => {
      e.preventDefault();
      if (busy || invalid) return;
      if (moving) {
        move({ id: moving.node.id, parentId, index: target?.node.children.length ?? rows.filter(r => !r.parent).length });
      } else if (title.trim()) create({ kind, data });
    }}>
      <h2 id="task-title">{moving ? "Move “" + moving.node.title + "”" : "New " + name}</h2>
      <fieldset disabled={busy}>
        {!moving && <>
          <div className="kind-options" role="group" aria-label="Create a">
            {kinds.map(k => <button key={k} type="button" aria-pressed={kind === k} onClick={() => {
              setKind(k);
              if (k === "unit" && target) setParent(target.subjectId);
            }}><Icon name={types[k].icon}/>{types[k].name}</button>)}
          </div>
          <label className="field"><span>{types[kind].name} title</span>
            <input required maxLength={160} value={title} onChange={e => setTitle(e.target.value)}
              placeholder={{ subject: "Computer science", unit: "Data structures", lesson: "Binary search", note: "Ideas for next week" }[kind]} />
          </label>
        </>}
        {moving && (moving.kind === "note" || moving.kind === "lesson") && <label className="field">
          <span>Organize as</span>
          <select value={kind} onChange={e => setKind(e.target.value as Kind)}>
            <option value="lesson">Lesson</option><option value="note">Personal note</option>
          </select>
        </label>}
        {nested && (choices.length ? <label className="field">
          <span>{kind === "unit" ? "Subject" : "Subject or unit"}</span>
          <select required value={parentId ?? ""} onChange={e => setParent(e.target.value)}>
            {choices.map(r => <option key={r.node.id} value={r.node.id}>{r.trail && r.trail + " / "}{r.node.title}</option>)}
          </select>
        </label> : <p>Create a subject first to give this {name} a home.</p>)}
        {task.inside && target === task.inside && <p>Adding the first child makes this {target.kind === "note" ? "note a subject" : "lesson a unit"}. The parent keeps its current visibility.</p>}
        {moving ? <p>Moving changes the address of this page and its children. Visibility stays the same. {kind === "note" && moving.node.visibility === "public" && "A published public note can still be read by everyone."}</p> :
          <p>{kind === "note" ? "Only you can see this note. You can change visibility in the editor." :
            "Starts as a draft. Readers need the page and its parents to be published."}</p>}
        {!moving && title.trim() && <small>/docs/{target ? target.node.path + "/" : ""}{data.slug}</small>}
        {error && <p className="alert" role="alert">{error}</p>}
        <footer>
          <button type="button" className="btn" onClick={close}>Cancel</button>
          <button className="btn primary" disabled={invalid || (!moving && !title.trim())}>
            {busy ? "Saving…" : moving ? "Move page" : "Create draft"}
          </button>
        </footer>
      </fieldset>
    </form>
  </dialog>;
}
