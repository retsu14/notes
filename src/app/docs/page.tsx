import Link from "next/link";
import { getContainer } from "@/composition/container";
import { getCurrentActor } from "@/composition/session";
import { Suspense } from "react";

export const metadata = { title: "Documentation" };

function flat<T extends { children: T[] }>(nodes: T[], out: T[] = []): T[] {
  for (const n of nodes) {
    out.push(n);
    flat(n.children, out);
  }
  return out;
}

async function Landing() {
  const actor = await getCurrentActor();
  const { docs } = getContainer();
  const [settings, nav] = await Promise.all([docs.settings.execute(undefined, actor), docs.navigation.execute(undefined, actor)]);
  const recent = flat(nav.tree).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6);
  return (
    <div className="landing">
      <h1>{settings.title}</h1>
      {settings.tagline ? <p className="tagline">{settings.tagline}</p> : null}
      {nav.tree.length === 0 ? (
        <div className="empty-state">
          <p>There are no pages to show yet.</p>
          <p><Link href="/studio">Open Studio</Link> to write the first one.</p>
        </div>
      ) : (
        <>
          <div className="sections">
            {nav.tree.map((n) => (
              <div key={n.id}>
                <h2><Link href={`/docs/${n.path}`}>{n.title}</Link></h2>
                <div>
                {n.summary ? <p className="blurb">{n.summary}</p> : null}
                {n.children.length ? (
                  <ul>
                    {n.children.slice(0, 5).map((c) => (
                      <li key={c.id}><Link href={`/docs/${c.path}`}>{c.title}</Link></li>
                    ))}
                  </ul>
                ) : null}
                </div>
              </div>
            ))}
          </div>
          <section className="recent">
            <h2>Recently updated</h2>
            <ul>
              {recent.map((n) => (
                <li key={n.id}>
                  <time dateTime={n.updatedAt}>{n.updatedAt.slice(0, 10)}</time>
                  <Link href={`/docs/${n.path}`}>{n.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}

export default function DocsHome() {
  return (
    <Suspense fallback={null}>
      <Landing />
    </Suspense>
  );
}
