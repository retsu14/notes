import type { PageViewDto } from "../application/dto";
import { blocksToText } from "../domain/blocks";

export function lesson(view: PageViewDto, site: string) {
  const { page, breadcrumbs } = view;
  const text = page.summary.trim() || blocksToText(page.content).replace(/\s+/g, " ").trim() || page.title;
  return {
    title: page.title, site, path: "/docs/" + page.path, breadcrumbs,
    description: text.length > 165 ? text.slice(0, 162).replace(/\s+\S*$/, "") + "…" : text,
    published: page.publishedAt, modified: page.updatedAt,
  };
}
