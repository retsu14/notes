"use client";

import { useState } from "react";

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function CopyCode({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={async () => {
        setState((await copy(text)) ? "done" : "failed");
        setTimeout(() => setState("idle"), 1600);
      }}
    >
      {state === "done" ? "Copied" : state === "failed" ? "Copy failed" : "Copy"}
    </button>
  );
}

/** Copies the whole page as Markdown (useful for pasting into an AI chat or notes). */
export function CopyMarkdown({ path }: { path: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "failed">("idle");
  return (
    <button
      type="button"
      className="btn"
      disabled={state === "busy"}
      onClick={async () => {
        setState("busy");
        try {
          const res = await fetch(`/api/v1/docs/markdown?path=${encodeURIComponent(path)}`);
          if (!res.ok) throw new Error("failed");
          const { markdown } = (await res.json()) as { markdown: string };
          setState((await copy(markdown)) ? "done" : "failed");
        } catch {
          setState("failed");
        }
        setTimeout(() => setState("idle"), 1800);
      }}
    >
      {state === "done" ? "Copied" : state === "failed" ? "Could not copy" : "Copy as Markdown"}
    </button>
  );
}
