"use client";

import { useEffect, useRef, useState } from "react";
import type { Heading } from "../../../domain/blocks";

export function Toc({ headings }: { headings: Heading[] }) {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length < 2) return;
    const sections = headings.map(h => document.getElementById(h.id)).filter(el => el !== null);
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      // Several anchors can share the same scroll position near the end.
      const target = atEnd && sections.find(el => el.matches(":target") && el.getBoundingClientRect().top >= 68);
      const current = target || (atEnd && window.scrollY > 0
        ? sections.at(-1)
        : sections.findLast(el => el.getBoundingClientRect().top <= 100));
      setActive(current?.id ?? headings[0].id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("hashchange", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, [headings]);

  useEffect(() => {
    const box = nav.current;
    const current = box?.querySelector("[aria-current]");
    if (!box || !current) return;
    const link = current.getBoundingClientRect();
    const bounds = box.getBoundingClientRect();
    if (link.top < bounds.top || link.bottom > bounds.bottom) {
      box.scrollTop += link.top - bounds.top - bounds.height / 2;
    }
  }, [active]);

  if (headings.length < 2) return null;
  return (
    <nav ref={nav} className="toc" aria-label="On this page">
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
