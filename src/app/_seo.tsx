import type { Metadata } from "next";
export { lesson } from "@/modules/docs/presentation/lesson-metadata";

export const origin = "https://notes.eliesertajanlangit.com";
export const home = {
  path: "/docs",
  title: "Lessons and notes",
  description: "Learn PHP, Laravel and information management with classroom examples, practice exercises and short questions to check your understanding.",
};
export const library = {
  path: "/lessons",
  title: "Browse lessons",
  description: "Browse subjects and personal notes, from your first PHP program to building and deploying a web application.",
};

interface Publication {
  title: string;
  description: string;
  path: string;
  site?: string;
  published?: string | null;
  modified?: string;
  breadcrumbs?: { title: string; path: string }[];
}

export function metadataFor(item: Publication): Metadata {
  const { path, description, published, modified, site = "Notebook" } = item;
  const title = item.title + " | " + site;
  const url = origin + path;
  const image = { url: origin + "/share" + path.split("?")[0], width: 1200, height: 630, alt: title };
  return {
    title, description, alternates: { canonical: url },
    openGraph: {
      ...(modified ? { type: "article" as const, publishedTime: published ?? undefined, modifiedTime: modified }
        : { type: "website" as const }),
      url, title, description, siteName: site, images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  };
}

export function structuredData(item: Publication) {
  const { title, description, path, breadcrumbs, site = "Notebook" } = item;
  const url = origin + path;
  const website = origin + "/docs#website";
  const graph: Record<string, unknown>[] = [];
  if (path === "/docs") graph.push({
    "@type": "WebSite", "@id": website, url, name: site, inLanguage: "en",
  });
  if (breadcrumbs) {
    const trail = [{ title: "All lessons", path: "/lessons" },
      ...breadcrumbs.map(b => ({ title: b.title, path: "/docs/" + b.path })), item];
    graph.push({
      "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
      itemListElement: trail.map((b, i) => ({
        "@type": "ListItem", position: i + 1, name: b.title, item: origin + b.path,
      })),
    });
  }
  graph.push({
    "@type": breadcrumbs ? ["WebPage", "LearningResource"] : "CollectionPage",
    "@id": url + "#page", name: title, url, description, inLanguage: "en",
    isPartOf: { "@id": website }, image: origin + "/share" + path.split("?")[0],
    datePublished: item.published ?? undefined, dateModified: item.modified,
    breadcrumb: breadcrumbs ? { "@id": url + "#breadcrumbs" } : undefined,
  });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export function JsonLd({ item }: { item: Publication }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(item) }} />;
}
