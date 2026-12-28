"use client";

import { NightOwl } from "../reader/night-owl";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { SiteSettings } from "../../../domain/site-settings";
import { StudioSkeleton } from "./studio-ui";
import { studioApi } from "./api";

export function SettingsForm() {
  const q = useQuery({ queryKey: ["docs", "settings"], queryFn: studioApi.settings, staleTime: 0 });
  if (q.isError) return <p role="alert">Could not load settings.</p>;
  if (!q.data) return <StudioSkeleton kind="settings" />;
  return <SettingsEditor initial={q.data} />;
}

function SettingsEditor({ initial }: { initial: SiteSettings }) {
  const qc = useQueryClient();
  const [s, setS] = useState<SiteSettings>(initial);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const save = useMutation({
    mutationFn: studioApi.saveSettings,
    onSuccess: (v) => { setS(v); setMsg({ ok: true, text: "Saved. The public site shows it on the next page load." }); void qc.invalidateQueries({ queryKey: ["docs"] }); },
    onError: (e: Error) => setMsg({ ok: false, text: e.message }),
  });
  const set = <K extends keyof SiteSettings>(k: K, v: SiteSettings[K]) => setS({ ...s, [k]: v });
  return (
    <form className="studio-settings" onSubmit={(e) => { e.preventDefault(); setMsg(null); save.mutate(s); }}>
      <header className="studio-heading desk-heading"><NightOwl className="desk-owl" /><h1>Site settings</h1><button className="btn primary" disabled={save.isPending}>{save.isPending ? "Saving…" : "Save settings"}</button></header>
      {msg && <p role={msg.ok ? "status" : "alert"} className={msg.ok ? "muted" : "alert"}>{msg.text}</p>}
      <section><div><h2>Library identity</h2><p>Choose the title and introduction readers see.</p></div><div>
      <label className="field"><span>Site name</span><input value={s.title} maxLength={60} required onChange={(e) => set("title", e.target.value)} /></label>
      <label className="field"><span>Tagline</span><input value={s.tagline} maxLength={160} onChange={(e) => set("tagline", e.target.value)} /><small>Shown under the name on the home page.</small></label>
      </div></section>
      <section><div><h2>Appearance</h2><p>Customise the highlight colour and site banner.</p></div><div>
      <label className="field"><span>Announcement</span><input value={s.announcement} maxLength={200} onChange={(e) => set("announcement", e.target.value)} /><small>A one-line banner above the header. Leave empty for none.</small></label>
      <label className="field"><span>Highlight colour</span><input type="color" value={s.accent} onChange={(e) => set("accent", e.target.value)} /><small>Marks the current page, links and notes.</small></label>
      </div></section>
      <section><div><h2>Navigation</h2><p>Share useful links and a footer across the library.</p></div><div>
      <fieldset style={{ border: 0, padding: 0, margin: "0 0 14px" }}>
        <legend style={{ fontWeight: 500, fontSize: 14, marginBottom: 6 }}>Header links (up to 8)</legend>
        {s.links.map((l, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
            <input aria-label={`Link ${i + 1} label`} placeholder="Label" value={l.label} onChange={(e) => set("links", s.links.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
            <input aria-label={`Link ${i + 1} address`} placeholder="/docs/page or https://…" value={l.href} onChange={(e) => set("links", s.links.map((x, j) => (j === i ? { ...x, href: e.target.value } : x)))} />
            <button type="button" className="btn" aria-label={`Remove link ${i + 1}`} onClick={() => set("links", s.links.filter((_, j) => j !== i))}>Remove</button>
          </div>
        ))}
        {s.links.length < 8 ? <button type="button" className="btn" onClick={() => set("links", [...s.links, { label: "", href: "" }])}>Add link</button> : null}
      </fieldset>
      <label className="field"><span>Footer text</span><input value={s.footer} maxLength={200} onChange={(e) => set("footer", e.target.value)} /></label>
      </div></section>
    </form>
  );
}

const ROLE_HELP = { admin: "Editing requires the configured owner ID", teacher: "Read member pages", student: "Read; sees signed-in pages" } as const;

export function UsersTable() {
  const q = useQuery({ queryKey: ["docs", "users"], queryFn: studioApi.users });
  const qc = useQueryClient();
  const [error, setError] = useState<string | null>(null);
  const set = useMutation({
    mutationFn: (v: { id: string; role: string }) => studioApi.setRole(v.id, v.role),
    onSuccess: () => { setError(null); void qc.invalidateQueries({ queryKey: ["docs", "users"] }); },
    onError: (e: Error) => { setError(e.message); void qc.invalidateQueries({ queryKey: ["docs", "users"] }); },
  });
  return (
    <>
      <h1>People</h1>
      <p className="lead">Only the configured owner can edit. Changing a role cannot transfer ownership.</p>
      {error ? <p role="alert" className="alert">{error}</p> : null}
      {q.isPending ? <StudioSkeleton /> : null}
      {q.data ? (
        <div className="panel" style={{ overflowX: "auto" }}>
          <table className="plain">
            <thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Role</th></tr></thead>
            <tbody>
              {q.data.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.createdAt.slice(0, 10)}</td>
                  <td>
                    <select aria-label={`Role of ${u.email}`} value={u.role} disabled={set.isPending} onChange={(e) => set.mutate({ id: u.id, role: e.target.value })}>
                      {(["admin", "teacher", "student"] as const).map((r) => <option key={r} value={r}>{r[0].toUpperCase() + r.slice(1)} - {ROLE_HELP[r]}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </>
  );
}
