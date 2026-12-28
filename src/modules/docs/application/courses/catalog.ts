import { markdownToBlocks } from "../../domain/markdown-import";
import { slugify } from "../../domain/slug";
import { Page } from "../../domain/page";
import { pageId, type PageId } from "../../domain/page-id";
import type { PageNode } from "../../domain/page-tree";
import { semesters, type Course, type Lesson } from "./types";

export function coursePages(course: Course) {
  const pages: Page[] = [];
  const first = course.slug === "im1";
  const semester = semesters.find(s => s.slug === course.slug)!;
  const now = new Date("2026-12-28T00:00:00Z");
  function add(slug: string, parentId: PageId | null, position: number, lesson: Lesson) {
    const id = pageId(semester.id.slice(0, -12) + String(pages.length + 1).padStart(12, "0"));
    const page = Page.create({
      id, parentId, position, slug, now, authorId: "course-library",
      title: lesson.title, summary: lesson.summary, content: markdownToBlocks(lesson.body),
    });
    page.changeStatus("published", now);
    pages.push(page);
    return id;
  }
  const root = add(course.slug, null, semesters.indexOf(semester) - 2, {
    ...course,
    body: course.overview ?? (first ? `## Year 2, Semester 2

Start with a three-line PHP file that greets a student. Learn how a browser displays the result, calculate grades, then build a form that checks attendance. You will use those skills to build a student management system with Laravel and MySQL.

## How to use this course

Read the topics in order. Before each lab, predict the result of the worked example. Run it in your class project, change one input and record what changed. Use invented student records throughout.

## What to keep

Save your entity diagram, migrations, validation examples and a short test log. For the final presentation, trace one successful change and one rejected request from the browser to the database.

## Lab references

Use the [PHP manual](https://www.php.net/manual/en/), [Laravel 12 documentation](https://laravel.com/docs/12.x), [MySQL manual](https://dev.mysql.com/doc/refman/8.4/en/) and [Laravel Vapor guide](https://docs.vapor.build/) alongside the examples. Code excerpts assume the surrounding project and relevant imports.` :
    `## Year 3, Semester 1

Start with a Laravel API and build a Next.js interface for managing student records. You will connect the two applications, package their services with Docker and plan a deployment to an Ubuntu VPS.

## How to use this course

Begin each lesson by tracing one request. Predict the URL, method, status and response before running the example. Keep fictional records in a separate practice environment. Use the self-check after attempting the lab.

## Evidence for the defense

Keep an API collection, a diagram of service connections, test results and a deployment log. Prepare to demonstrate a successful request, a rejected request and recovery after a service restart.

## Lab references

Use the [Sanctum guide](https://laravel.com/docs/12.x/sanctum), [Next.js App Router guide](https://nextjs.org/docs/app), [Docker Compose networking guide](https://docs.docker.com/compose/how-tos/networking/) and [Nginx proxy reference](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) as you test the examples.`),
  });
  const legacy = first || course.slug === "im2";
  let week = 1;
  course.units.forEach((unit, i) => {
    // Keep existing bookmarks valid while displaying only descriptive titles.
    const unitId = add(legacy ? "unit-" + (i + 1) : slugify(unit.title), root, i, {
      title: unit.title, summary: unit.summary,
      body: "## What you’ll learn\n\n" + unit.lessons.map(lesson =>
        `**${lesson.title}** — ${lesson.summary}`).join("\n\n"),
    });
    unit.lessons.forEach((lesson, j) => {
      add(legacy ? "week-" + week : slugify(lesson.title), unitId, j, lesson);
      week++;
    });
  });
  return pages.map(page => page.toSnapshot());
}

export type Bundle = ReturnType<typeof coursePages>;

/** A stored course wins even if its owner has made it private or changed its address. */
export function available(bundle: Bundle, stored: PageNode[]) {
  const root = bundle[0];
  return !stored.some(n => n.id === root.id || (n.parentId === null && n.slug === root.slug));
}
