"use client";

import { useState } from "react";
import Link from "next/link";

export function Feedback({ pageId }: { pageId: string }) {
  const [state, setState] = useState<"ask" | "comment" | "sent" | "error">("ask");
  const [helpful, setHelpful] = useState(true);
  const [busy, setBusy] = useState(false);

  async function send(isHelpful: boolean, comment = "") {
    setBusy(true);
    const res = await fetch("/api/v1/docs/feedback", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ pageId, helpful: isHelpful, comment }),
    });
    setBusy(false);
    setState(res.ok ? "sent" : "error");
  }

  if (state === "sent") return <p role="status">Thanks, your feedback was saved.</p>;
  if (state === "error") return <p role="alert">Could not save your feedback. Try again later.</p>;
  if (state === "comment") {
    return (
      <form
        className="feedback"
        onSubmit={(e) => {
          e.preventDefault();
          void send(helpful, String(new FormData(e.currentTarget).get("comment") ?? ""));
        }}
      >
        <label htmlFor="fb-comment">{helpful ? "What worked well?" : "What was missing or unclear?"} (optional)</label>
        <p id="fb-hint">Leave out names, student IDs and grades. <Link href="/privacy#feedback">How feedback is used</Link></p>
        <textarea id="fb-comment" aria-describedby="fb-hint" name="comment" rows={3} maxLength={500} />
        <button className="btn" type="submit" disabled={busy}>Send feedback</button>
      </form>
    );
  }
  return (
    <div className="feedback" role="group" aria-label="Was this page helpful?">
      <span>Was this page helpful?</span>
      <button className="btn" type="button" onClick={() => { setHelpful(true); setState("comment"); }}>Yes</button>
      <button className="btn" type="button" onClick={() => { setHelpful(false); setState("comment"); }}>No</button>
    </div>
  );
}
