import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArticle } from "@/composition/docs-reader";
import { BlockRenderer } from "@/modules/docs/presentation/ui/reader/block-renderer";
import { CopyMarkdown } from "@/modules/docs/presentation/ui/reader/copy-buttons";
import { Feedback } from "@/modules/docs/presentation/ui/reader/feedback";
import { Toc } from "@/modules/docs/presentation/ui/reader/toc";

async function Article({ params }: { params: PageProps<"/docs/[...slug]">["params"] }) {
  const { slug } = await params;
  const segments = slug.map((s) => decodeURIComponent(s));
  const article = await getArticle(segments);
  if (!article) notFound();
  const { view, settings } = article;
  const { page, headings, breadcrumbs, prev, next } = view;
  return (
    <div className="article-grid">
      <title>{`${page.title} - ${settings.title}`}</title>
      {page.summary ? <meta name="description" content={page.summary} /> : null}
      <article className="article">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/docs">Docs</Link>
          {breadcrumbs.map((b) => (
            <span key={b.path}>/ <Link href={`/docs/${b.path}`}>{b.title}</Link></span>
          ))}
        </nav>
        <div className="article-head">
          <h1>
            {page.title}
            {page.status !== "published" ? <span className="badge-draft">{page.status === "draft" ? "Draft" : "In review"}</span> : null}
          </h1>
          <CopyMarkdown path={page.path} />
        </div>
        {page.summary ? <p className="summary">{page.summary}</p> : null}
        <BlockRenderer blocks={page.content} />
        <div className="meta">
          <span>Last updated <time dateTime={page.updatedAt}>{page.updatedAt.slice(0, 10)}</time></span>
          <Feedback pageId={page.id} />
        </div>
        <nav className="pager" aria-label="Pagination">
          {prev ? <Link href={`/docs/${prev.path}`}><small>Previous</small>{prev.title}</Link> : <span />}
          {next ? <Link href={`/docs/${next.path}`}><small>Next</small>{next.title}</Link> : <span />}
        </nav>
      </article>
      <Toc headings={headings} />
    </div>
  );
}

export default function DocsPage(props: PageProps<"/docs/[...slug]">) {
  return (
    <Suspense fallback={<div className="article-grid"><p className="muted">Loading…</p></div>}>
      <Article params={props.params} />
    </Suspense>
  );
}
