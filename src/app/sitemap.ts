import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getContainer } from "@/composition/container";
import { origin } from "./_seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection(); // read the database per request, not at build time
  const pages = await getContainer().docs.exportPublic.execute({ withMarkdown: false });
  return [{ url: `${origin}/docs` }, { url: `${origin}/lessons` },
    { url: `${origin}/privacy` }, { url: `${origin}/terms` },
    ...pages.map(p => ({ url: `${origin}/docs/${p.path}`, lastModified: p.updatedAt }))];
}
