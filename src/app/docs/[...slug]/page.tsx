import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArticle, getPublicArticle } from "@/composition/docs-reader";
import { JsonLd, lesson, metadataFor } from "@/app/_seo";
import type { Metadata } from "next";
import { BlockRenderer } from "@/modules/docs/presentation/ui/reader/block-renderer";
import { CopyMarkdown } from "@/modules/docs/presentation/ui/reader/copy-buttons";
import { Feedback } from "@/modules/docs/presentation/ui/reader/feedback";
import { Toc } from "@/modules/docs/presentation/ui/reader/toc";
import { sameSubject } from "@/modules/docs/presentation/ui/reader/notebook-index";
import { LessonContents } from "@/modules/docs/presentation/ui/reader/lesson-index";
import { NightOwl } from "@/modules/docs/presentation/ui/reader/night-owl";
import { LessonSkeleton } from "@/modules/docs/presentation/ui/reader/skeletons";

export async function generateMetadata({ params }: PageProps<"/docs/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicArticle(slug.join("/"));
  return article ? metadataFor(lesson(article.view, article.settings.title))
    : { title: "Notebook", robots: { index: false, follow: false } };
}

async function Article({ params }: { params: PageProps<"/docs/[...slug]">["params"] }) {
  const { slug } = await params;
  const [article, published] = await Promise.all([getArticle(slug), getPublicArticle(slug.join("/"))]);
  if (!article) notFound();
  const { view } = article;
  const { page, headings, breadcrumbs } = view;
  const prev = view.prev && sameSubject(page.path, view.prev.path) ? view.prev : null;
  const next = view.next && sameSubject(page.path, view.next.path) ? view.next : null;
  return (
    <div className="article-grid">
      {published && <JsonLd item={lesson(published.view, published.settings.title)} />}
      <article className="article">
        <header className="lesson-banner">
          <NightOwl className="lesson-sky" />
          <div className="lesson-intro">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/lessons">All lessons</Link>
              {breadcrumbs.map(b => (
                <span key={b.path}>/ <Link href={`/docs/${b.path}`}>{b.title}</Link></span>
              ))}
            </nav>
            {page.status !== "published" && <span className="badge-draft">{page.status === "draft" ? "Draft" : "In review"}</span>}
            <h1>{page.title}</h1>
            {page.summary && <p className="summary">{page.summary}</p>}
          </div>
        </header>
        {headings.length >= 2 && (
          <details className="compact-toc">
            <summary>On this page</summary>
            <nav aria-label="On this page">
              {headings.map(h => <a key={h.id} href={`#${h.id}`} data-level={h.level}>{h.text}</a>)}
            </nav>
          </details>
        )}
        <LessonContents path={page.path} />
        <BlockRenderer blocks={page.content} />
        <div className="meta">
          <span>Updated <time dateTime={page.updatedAt}>{page.updatedAt.slice(0, 10)}</time></span>
          <CopyMarkdown path={page.path} />
          {!view.bundled && <Feedback pageId={page.id} />}
        </div>
        {(prev || next) && <nav className="pager" aria-label="Pagination">
          {prev ? <Link href={`/docs/${prev.path}`}><small><span aria-hidden="true">← </span>Previous</small>{prev.title}</Link> : <span />}
          {next ? <Link href={`/docs/${next.path}`}><small>Next<span aria-hidden="true"> →</span></small>{next.title}</Link> : <span />}
        </nav>}
      </article>
      <Toc headings={headings} />
    </div>
  );
}

export default function DocsPage(props: PageProps<"/docs/[...slug]">) {
  return (
    <Suspense fallback={<LessonSkeleton />}>
      <Article params={props.params} />
    </Suspense>
  );
}
