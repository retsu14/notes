"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { semesters } from "../../../application/courses/types";
import { NotebookTree } from "./docs-frame";
import { collectPages, selectPages } from "./notebook-index";
import styles from "./library.module.css";

const date = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

type Entry = ReturnType<typeof collectPages>["entries"][number];

function LessonCard({ entry, tone, latest }: { entry: Entry; tone: number; latest: boolean }) {
  const { node, trail, group } = entry;
  const type = group === "@notes" ? "Note" : !trail ? "Subject" :
    node.children.length || node.path.split("/").at(-1)?.startsWith("unit-") ? "Topic" : "Lesson";
  return (
    <Link className={styles.card} data-tone={tone} href={`/docs/${node.path}`}>
      <span className={styles.marker} aria-hidden="true" />
      <span className={styles.trail}>{trail || type}</span>
      <h2>{node.title}</h2>
      {node.summary && <p>{node.summary}</p>}
      <div className={styles.foot}>
        {latest ? <time dateTime={node.updatedAt}>{date.format(new Date(node.updatedAt))}</time> :
          <span>{node.children.length ? node.children.length + (node.children.length === 1 ? " page inside" : " pages inside") : type === "Subject" ? "Overview" : "Read " + type.toLowerCase()}</span>}
        <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

function coverFor(title: string) {
  if (title === "Information Management 2") return 3;
  if (/computer|programming|coding|software|information management/i.test(title)) return 0;
  if (/math|geometry|algebra|physics/i.test(title)) return 1;
  return 2;
}

function CoverArt({ tone }: { tone: number }) {
  return <svg viewBox="0 0 160 104" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <circle cx="86" cy="52" r="44" fill="white" opacity=".35" stroke="none" />
    {tone === 3 ? <g>
      <path d="M80 25v26H44v20m36-20h36v20" />
      {[ [56, 9], [20, 68], [92, 68] ].map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`}>
        <rect width="48" height="26" rx="6" fill="#fff9ed" /><path d="M10 13h2m9 0h16" />
      </g>)}
    </g> : tone === 0 ? <g transform="rotate(-8 80 52)">
      <rect x="34" y="16" width="92" height="68" rx="7" fill="currentColor" />
      <rect x="30" y="12" width="92" height="68" rx="7" fill="#fffaf0" />
      <path d="M30 29h92M40 21h1m7 0h1m7 0h1M63 43l-13 11 13 10m26-21 13 11-13 10m-8-26L71 69" />
    </g> : tone === 1 ? <g>
      <ellipse cx="78" cy="55" rx="64" ry="19" transform="rotate(-24 78 55)" />
      <path d="m47 72 31-58 36 58Z" fill="#ffcd69" />
      <path d="M78 14 68 88l46-16Z" fill="#fff6d9" />
      <path d="m47 72 21 16-2-12Z" fill="currentColor" />
      <circle cx="121" cy="27" r="9" fill="#ff9576" />
    </g> : <g transform="rotate(9 80 52)">
      <path d="M47 13h58v78H47z" fill="#fffaf0" />
      <path d="M58 30h34M58 42h26M58 54h18M58 77h18" />
      <path d="M84 75l3-17 38-47 13 10-38 47Z" fill="#ffce75" />
      <path d="m87 58 13 10m16-46 13 10M84 75l5-2-4-4Z" />
    </g>}
    <path d="M18 17v10m-5-5h10m110 48v14m-7-7h14" />
  </svg>;
}

export function SubjectPreview({ owner }: { owner: boolean }) {
  const tree = useContext(NotebookTree);
  const router = useRouter();
  useEffect(() => {
    if (location.hash === "#lessons" || location.hash === "#subjects" ||
        ["subject", "order", "page"].some(key => new URLSearchParams(location.search).has(key))) {
      router.replace("/lessons" + location.search);
    }
  }, [router]);
  const { groups } = useMemo(() => collectPages(tree), [tree]);
  if (!tree.length) return <p className={styles.empty}>No lessons have been published yet. {owner && <Link href="/studio">Open Studio</Link>}</p>;
  return <section className={styles.index}>
    <div className={styles.sectionHead}>
      <h2>Pick a subject</h2>
      <Link href="/lessons">Browse all lessons <span aria-hidden="true">→</span></Link>
    </div>
    <div className={styles.preview}>
      {groups.slice(0, 3).map(({ key, title, count }, i) => (
        <Link key={key} className={styles.card} data-tone={i} href={semesters.some(s => s.slug === key && tree.some(n => n.id === s.id)) ? `/docs/${key}` : { pathname: "/lessons", query: { subject: key } }}>
          <div className={styles.art}><CoverArt tone={coverFor(title)} /></div>
          <div className={styles.caption}>
            <h3>{title}</h3>
            {key === "im1" && <p>Year 2 · Semester 2</p>}
            {key === "im2" && <p>Year 3 · Semester 1</p>}
            <span>{count} {count === 1 ? "page" : "pages"} <span aria-hidden="true">→</span></span>
          </div>
        </Link>
      ))}
    </div>
  </section>;
}

export function LessonIndex({ owner }: { owner: boolean }) {
  const router = useRouter();
  const tree = useContext(NotebookTree);
  const index = useMemo(() => collectPages(tree), [tree]);
  const params = useSearchParams();
  const latest = params.get("order") === "latest";
  const subject = params.get("subject") ?? "";
  const requested = Number(params.get("page"));
  const { group, page, pages, rows } = useMemo(
    () => selectPages(index, subject, latest, requested),
    [index, subject, latest, requested],
  );
  const selected = group?.key ?? "";
  const [query, setQuery] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const groups = index.groups.filter(g => g.title.toLowerCase().includes(query.trim().toLowerCase()));
  if (!tree.length) return <div className={styles.empty}>
    <p>No lessons have been published yet.</p>
    {owner && <p><Link href="/studio">Open Studio</Link> to write the first one.</p>}
  </div>;

  function address(subject: string, byDate: boolean, number = 1) {
    const query = new URLSearchParams();
    if (subject) query.set("subject", subject);
    if (byDate) query.set("order", "latest");
    if (number > 1) query.set("page", String(number));
    return "/lessons" + (query.size ? "?" + query : "");
  }

  function change(subject: string, byDate: boolean, number = 1) {
    router.push(address(subject, byDate, number), { scroll: false });
    if (number !== page || (heading.current?.getBoundingClientRect().top ?? 0) < 70) {
      heading.current?.scrollIntoView({ block: "start" });
      heading.current?.focus({ preventScroll: true });
    }
  }

  return <div className={styles.index} id="lessons">
    <section className={styles.recent}>
      <div className={styles.sectionHead}>
        <h1 ref={heading} tabIndex={-1}>Explore lessons</h1>
        <select aria-label="Sort pages" value={latest ? "latest" : "tree"} onChange={e => change(selected, e.target.value === "latest")}>
          <option value="tree">In order</option>
          <option value="latest">Latest first</option>
        </select>
      </div>
      <div id="subjects" className={styles.subjects}>
        {index.groups.length > 8 && <input type="search" aria-label="Find a subject" placeholder="Find a subject" value={query} onChange={e => setQuery(e.target.value)} />}
        <button aria-pressed={!selected} onClick={() => change("", latest)}>All subjects <span>{index.entries.length}</span></button>
        <div className={styles.groupList}>
          {groups.map(g => <button key={g.key} aria-pressed={g.key === selected} onClick={() => change(g.key, latest)}>
            {g.title} <span>{g.count}</span>
          </button>)}
          {!groups.length && <p role="status">No matching subjects.</p>}
        </div>
      </div>
      <select className={styles.mobileSubject} aria-label="Filter by subject" value={selected} onChange={e => change(e.target.value, latest)}>
        <option value="">All subjects ({index.entries.length})</option>
        {index.groups.map(g => <option key={g.key} value={g.key}>{g.title} ({g.count})</option>)}
      </select>
      <p className="sr-only" role="status">{group?.title ?? "All pages"}, {group?.count ?? index.entries.length} pages</p>
      <ul className={styles.grid}>
        {rows.map(entry => (
          <li key={entry.node.id}>
            <LessonCard entry={entry} tone={index.groups.findIndex(g => g.key === entry.group) % 3} latest={latest} />
          </li>
        ))}
      </ul>
      {pages > 1 && <nav className={styles.paging} aria-label="Notebook pages">
        {page === 1 ? <button disabled>Previous</button> : <Link rel="prev" href={address(selected, latest, page - 1)}>Previous</Link>}
        <span role="status">Page {page} of {pages}</span>
        {page === pages ? <button disabled>Next</button> : <Link rel="next" href={address(selected, latest, page + 1)}>Next</Link>}
      </nav>}
    </section>

  </div>;
}

export function LessonContents({ path }: { path: string }) {
  const tree = useContext(NotebookTree);
  let children = tree;
  const segments = path.split("/");
  for (let i = 0; i < segments.length; i++) {
    const prefix = segments.slice(0, i + 1).join("/");
    children = children.find(n => n.path === prefix)?.children ?? [];
  }
  if (!children.length) return null;
  return <details className="lesson-contents" open={children.length <= 6}>
    <summary>In this section ({children.length})</summary>
    <ol>{children.map(child => <li key={child.id}><Link href={`/docs/${child.path}`}>{child.title}</Link></li>)}</ol>
  </details>;
}
