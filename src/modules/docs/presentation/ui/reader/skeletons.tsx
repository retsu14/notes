"use client";

import { usePathname, useSelectedLayoutSegment } from "next/navigation";
import { Suspense } from "react";
import styles from "./library.module.css";

function Lines({ widths }: { widths: number[] }) {
  return (
    <div className="reader-lines" aria-hidden="true">
      {widths.map((width, index) => (
        <span key={index} style={{ width: width + "%" }} />
      ))}
    </div>
  );
}

export function LibrarySkeleton({ catalog = false }: { catalog?: boolean }) {
  return (
    <div className={styles.library} role="status" aria-label="Loading library">
      {!catalog && <div className={styles.cover}>
        <div className={styles.challenge}><Lines widths={[74, 89, 65, 98]} /></div>
      </div>}
      <div className={styles.index}>
        <Lines widths={[36]} />
        <div className={catalog ? styles.grid : styles.preview}>
          {Array.from({ length: catalog ? 6 : 3 }, (_, i) => <div className={styles.card} key={i}><Lines widths={[48, 75, 90, 65]} /></div>)}
        </div>
      </div>
    </div>
  );
}

export function LessonSkeleton() {
  return (
    <div className="article-grid lesson-placeholder" role="status" aria-label="Loading lesson">
      <div className="article">
        <div className="lesson-banner"><div className="lesson-intro"><Lines widths={[42, 90, 76]} /></div></div>
        <Lines widths={[100, 97, 88, 96, 44]} />
      </div>
      <div className="toc"><Lines widths={[46, 78, 67, 81]} /></div>
    </div>
  );
}

function Shell({ library = false, catalog = false }: { library?: boolean; catalog?: boolean }) {
  return (
    <div className="docs-frame reader" data-library={library}>
      <div className="library-bar header-placeholder"><Lines widths={[100]} /></div>
      {!library && <div className="docs-side"><Lines widths={[54, 90, 72, 81, 56, 72]} /></div>}
      <div className="docs-main">{library ? <LibrarySkeleton catalog={catalog} /> : <LessonSkeleton />}</div>
    </div>
  );
}

function RouteSkeleton() {
  const segment = useSelectedLayoutSegment();
  const catalog = usePathname() === "/lessons";
  return <Shell library={catalog || segment === null} catalog={catalog} />;
}

export function FrameSkeleton() {
  // Unknown catch-all segments can suspend during prerendering.
  return <Suspense fallback={<Shell />}><RouteSkeleton /></Suspense>;
}

export function SearchSkeleton() {
  return (
    <div className="results-placeholder" aria-hidden="true">
      <Lines widths={[52, 88]} />
      <Lines widths={[68, 79]} />
    </div>
  );
}
