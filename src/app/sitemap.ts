import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getContainer } from "@/composition/container";
import { getSiteOrigin } from "@/composition/docs-reader";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection(); // read the database per request, not at build time
  const origin = getSiteOrigin();
  const pages = await getContainer().docs.exportPublic.execute({ withMarkdown: false });
  return [{ url: `${origin}/docs` }, { url: `${origin}/lessons` }, ...pages.map((p) => ({ url: `${origin}/docs/${p.path}` }))];
}
