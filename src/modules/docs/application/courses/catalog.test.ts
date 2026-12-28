import { describe, expect, it, vi } from "vitest";
import { Page } from "../../domain/page";
import { ExportPublicDocs, GetNavigation, GetPageByPath, GetPageMarkdown, SearchPages } from "../reading";
import { makeDocsDeps } from "../testing/in-memory";
import { coursePages } from "./catalog";
import { blocksToMarkdown } from "../../domain/blocks";
import { markdownToBlocks } from "../../domain/markdown-import";
import { javascript } from "./javascript";
import { frontend } from "./frontend";
import { databases } from "./databases";
import { im1 } from "./im1";
import { im2 } from "./im2";
import { ImportCourse } from "./import-course";

const courses = [im1, im2].map(coursePages);
const deps = () => ({ ...makeDocsDeps(), courses });

describe("teaching courses", () => {
  it("opens every practice lesson and preserves teaching cues when copied", async () => {
    const all = [...courses, ...[javascript, frontend, databases].map(coursePages)];
    const d = { ...deps(), courses: all };
    const { tree } = await new GetNavigation(d).execute(undefined, null);
    expect(tree.map(n => n.path)).toEqual(["im1", "im2", "javascript", "frontend", "databases"]);
    expect(new Set(all.flat().map(p => p.id)).size).toBe(105);
    for (const subject of tree) {
      for (const lesson of subject.children.flatMap(topic => topic.children)) {
        const segments = lesson.path.split("/");
        const view = await new GetPageByPath(d).execute({ segments }, null);
        expect(view.bundled).toBe(true);
        const page = all.flat().find(p => p.id === lesson.id)!;
        const markdown = blocksToMarkdown(page.content);
        expect(markdown, lesson.path).toContain("## Practice");
        expect(markdown, lesson.path).toMatch(/^- /m);
        expect(markdown, lesson.path).toMatch(/\*\*[^*]+\*\*/);
        expect(markdown).not.toContain("[!TIP]");
        expect(markdownToBlocks(markdown).some(b => b.type === "callout" && b.props?.kind === "tip")).toBe(true);
      }
    }
  });

  it("opens with standalone PHP and uses descriptive titles throughout", () => {
    const first = courses[0][2];
    expect(first.contentText).toContain("<?php");
    expect(first.contentText).toContain("php hello.php");
    expect(first.contentText).not.toContain("Laravel");
    const basics = courses[0].slice(2, 5).map(p => p.contentText).join(" ");
    for (const concept of ["strict_types", "array_filter", "htmlspecialchars", "session_start",
      "interface Reminder", "abstract class", "extends Report", "implements Reminder",
      "dependency injection", "trait HasLabel", "namespace School", "composer dump-autoload", "json_decode"]) {
      expect(basics.includes(concept), concept).toBe(true);
    }
    for (const page of courses.flat()) {
      expect([page.title, page.summary, page.contentText].join(" ")).not.toMatch(/\b(units?|weeks?)\b/i);
    }
  });

  it("exposes all units and weeks without creating database pages", async () => {
    const d = deps();
    const { tree } = await new GetNavigation(d).execute(undefined, null);
    expect(tree.map(n => n.path)).toEqual(["im1", "im2"]);
    for (const subject of tree) {
      expect(subject.children.map(u => u.children.length)).toEqual([3, 2, 3, 1, 3, 3, 2, 1]);
      const lessons = subject.children.flatMap(u => u.children);
      for (const [i, lesson] of lessons.entries()) {
        expect(lesson.path.endsWith("/week-" + (i + 1))).toBe(true);
        const segments = lesson.path.split("/");
        const view = await new GetPageByPath(d).execute({ segments }, null);
        expect(view.bundled).toBe(true);
        expect(view.headings.length).toBeGreaterThanOrEqual(4);
        expect(view.breadcrumbs[0].path).toEqual(subject.path);
        const copy = await new GetPageMarkdown(d).execute({ segments }, null);
        expect(copy.markdown).toContain("Check your reasoning");
        expect(copy.markdown).toContain("Practice");
      }
    }
    expect(await new ExportPublicDocs(d).execute({ withMarkdown: true })).toHaveLength(54);
    expect(d.pages.rows.size).toBe(0);
  });

  it("gives all PHP OOP topics their own reader links", async () => {
    const view = await new GetPageByPath(deps()).execute({ segments: ["im1", "unit-1", "week-3"] }, null);
    const topics = view.headings.filter(h => h.text.startsWith("PHP"));
    expect(topics.map(h => h.text)).toEqual([
      "PHP: What is OOP?", "PHP classes and objects", "PHP constructors", "PHP destructors",
      "PHP access modifiers", "PHP inheritance", "PHP class constants", "PHP abstract classes",
      "PHP interfaces", "PHP traits", "PHP static methods", "PHP static properties",
      "PHP namespaces", "PHP iterables",
    ]);
    expect(new Set(topics.map(h => h.id)).size).toBe(14);
  });

  it("keeps search scoped after switching and supports global search", async () => {
    const search = new SearchPages(deps());
    const input = { query: "Laravel" };
    for (const subject of ["im1", "im2"]) {
      const { results } = await search.execute({ ...input, subject }, null);
      expect(results.length).toBeGreaterThan(0);
      expect(results.every(hit => hit.path.startsWith(subject))).toBe(true);
    }
    expect((await search.execute({ query: "Nginx" }, null)).results[0].path).toMatch(/^im2\//);
  });

  it("allows only an admin to import and honors subsequent unpublishing", async () => {
    const d = deps();
    const insert = vi.fn(async (pages: typeof courses[number]) => {
      for (const p of pages) await d.pages.save(Page.rehydrate(p));
    });
    const owner = { role: "admin", userId: "owner" };
    const importer = new ImportCourse(d, { insert });
    const input = { slug: "im1" };
    await expect(importer.execute(input, { role: "student", userId: "s" })).rejects.toThrow();
    expect(insert).not.toHaveBeenCalled();
    const root = await importer.execute(input, owner);
    expect(d.pages.rows.size).toBe(27);
    await expect(importer.execute(input, owner)).rejects.toThrow();
    const page = await d.pages.findById(root);
    page!.changeStatus("draft", d.clock.now());
    await d.pages.save(page!);
    const nav = await new GetNavigation(d).execute(undefined, null);
    expect(nav.tree.map(n => n.path)).toEqual(["im2"]);
    expect((await new SearchPages(d).execute({ query: "Laravel", subject: "im1" }, null)).results).toEqual([]);
  });
});
