"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { placement } from "./drop";
import type { Row } from "./organizer";

type Target = NonNullable<ReturnType<typeof placement>>;
type Preview = { source: string; target: Target | null; x: number; y: number };

export function useOutlineDrag(rows: Row[], save: (target: Target) => void) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), [rows]);

  function start(e: PointerEvent<HTMLButtonElement>, source: Row) {
    if (!e.isPrimary || e.button !== 0 || cancel.current) return;
    const handle = e.currentTarget;
    const { pointerId, clientX, clientY } = e;
    handle.setPointerCapture(pointerId);
    let x = clientX, y = clientY, active = false, frame = 0;
    const byId = new Map(rows.map(row => [row.node.id, row]));

    function locate() {
      const element = document.elementFromPoint(x,y)?.closest<HTMLElement>("[data-row]");
      const row = element && byId.get(element.dataset.row!);
      if (!element || !row) return null;
      const rect = element.getBoundingClientRect();
      return placement(source, row, (y - rect.top) / rect.height);
    }
    function draw() {
      const speed = y < 60 ? -14 : y > window.innerHeight - 60 ? 14 : 0;
      if (speed) window.scrollBy(0, speed);
      setPreview({ source: source.node.id, x, y, target: locate() });
      frame = speed ? requestAnimationFrame(draw) : 0;
    }
    function move(event: globalThis.PointerEvent) {
      if (event.pointerId !== pointerId) return;
      x = event.clientX;
      y = event.clientY;
      if (!active && Math.hypot(x - clientX, y - clientY) < 5) return;
      active = true;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function finish(event: globalThis.PointerEvent) {
      if (event.pointerId !== pointerId) return;
      x = event.clientX;
      y = event.clientY;
      const target = active && locate();
      stop();
      if (target) save(target);
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") stop();
    }
    function stop() {
      cancelAnimationFrame(frame);
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", finish);
      handle.removeEventListener("pointercancel", stop);
      handle.removeEventListener("lostpointercapture", stop);
      window.removeEventListener("keydown", key);
      window.removeEventListener("blur", stop);
      if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
      cancel.current = null;
      setPreview(null);
    }
    cancel.current = stop;
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", finish);
    handle.addEventListener("pointercancel", stop);
    handle.addEventListener("lostpointercapture", stop);
    window.addEventListener("keydown", key);
    window.addEventListener("blur", stop);
  }

  return { preview, start };
}
