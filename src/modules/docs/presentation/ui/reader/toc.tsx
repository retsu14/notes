"use client";

import { useEffect, useState } from "react";
import type { Heading } from "../../../domain/blocks";

export function Toc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting);
        const first = headings.find((h) => seen.get(h.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;
  return (
    <nav className="toc" aria-label="On this page">
      <p>On this page</p>
      <ul>
        {headings.map((h) => (
          <li key={h.id} data-level={h.level}>
            <a href={`#${h.id}`} aria-current={active === h.id ? "location" : undefined}>{h.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
