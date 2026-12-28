import type { Actor } from "@/shared/application/ports";
import { ConflictError, NotFoundError } from "@/shared/domain/errors";
import type { PageSnapshot } from "../../domain/page";
import type { PageRevision } from "../../domain/ports";
import { requireAdmin, type DocsDeps } from "../deps";
import { available } from "./catalog";

interface CourseWriter {
  insert(pages: PageSnapshot[], revisions: PageRevision[]): Promise<void>;
}

export class ImportCourse {
  constructor(private readonly d: DocsDeps, private readonly writer: CourseWriter) {}

  async execute({ slug }: { slug: string }, actor: Actor) {
    requireAdmin(actor);
    const bundle = this.d.courses?.find(b => b[0].slug === slug);
    if (!bundle) throw new NotFoundError("Course");
    const nodes = await this.d.pages.findAllNodes();
    if (!available(bundle, nodes)) throw new ConflictError("Course already exists");
    const now = this.d.clock.now();
    const pages = bundle.map(p => ({
      ...p, authorId: actor.userId, createdAt: now, updatedAt: now, publishedAt: now,
    }));
    const revisions = pages.map(p => ({
      id: this.d.ids.next(), pageId: p.id, version: p.version, title: p.title, summary: p.summary,
      content: p.content, authorId: actor.userId, note: "Imported teaching course", createdAt: now,
    }));
    await this.writer.insert(pages, revisions);
    return pages[0].id;
  }
}
