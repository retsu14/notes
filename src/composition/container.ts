import { ImportCourse } from "@/modules/docs/application/courses/import-course";
import { coursePages } from "@/modules/docs/application/courses/catalog";
import { im1 } from "@/modules/docs/application/courses/im1";
import { im2 } from "@/modules/docs/application/courses/im2";
import "server-only";
import { CreateNote, DeleteNote, GetNote, ListMyNotes, UpdateNote, type NoteDeps } from "@/modules/notes/application/use-cases";
import { DrizzleNoteRepository } from "@/modules/notes/infrastructure/db/drizzle-note-repository";
import { createNotesController } from "@/modules/notes/presentation/http/notes.controller";
import { ChangeUserRole, ListUsers, UpdateSiteSettings } from "@/modules/docs/application/admin";
import {
  ChangePageStatus, CreatePage, DeletePage, GetPageForEditing, GetRevision, ListAllPages, ListRevisions, MovePage,
  RestoreRevision, UpdatePage,
} from "@/modules/docs/application/authoring";
import type { DocsDeps } from "@/modules/docs/application/deps";
import {
  ExportPublicDocs, GetNavigation, GetPageByPath, GetPageMarkdown, GetSiteSettings, SearchPages, SubmitFeedback,
} from "@/modules/docs/application/reading";
import {
  DrizzleCourseWriter, DrizzleFeedbackRepository, DrizzlePageRepository, DrizzlePageSearch, DrizzleRevisionRepository,
  DrizzleSettingsRepository, DrizzleUserDirectory,
} from "@/modules/docs/infrastructure/db/drizzle-docs-repositories";
import { createDocsController } from "@/modules/docs/presentation/http/docs.controller";
import { getDbContext } from "@/shared/infrastructure/db";
import { InProcessEventPublisher, systemClock, uuidGenerator } from "@/shared/infrastructure/system";

export function reportError(error: unknown): void {
  // Details go to the server log only; clients get a generic 500.
  console.error("[unhandled]", error);
}

function build() {
  const ctx = getDbContext();
  const events = new InProcessEventPublisher(reportError);
  const deps: NoteDeps = {
    notes: new DrizzleNoteRepository(ctx),
    clock: systemClock,
    ids: uuidGenerator,
    tx: ctx,
    events,
  };
  const docsDeps: DocsDeps = {
    courses: [im1, im2, javascript, frontend, databases].map(coursePages),
    pages: new DrizzlePageRepository(ctx),
    revisions: new DrizzleRevisionRepository(ctx),
    settings: new DrizzleSettingsRepository(ctx),
    feedback: new DrizzleFeedbackRepository(ctx),
    search: new DrizzlePageSearch(ctx),
    users: new DrizzleUserDirectory(ctx),
    clock: systemClock,
    ids: uuidGenerator,
    tx: ctx,
    events,
  };
  const docsUseCases = {
    navigation: new GetNavigation(docsDeps),
    pageByPath: new GetPageByPath(docsDeps),
    markdown: new GetPageMarkdown(docsDeps),
    settings: new GetSiteSettings(docsDeps),
    search: new SearchPages(docsDeps),
    feedback: new SubmitFeedback(docsDeps),
    exportPublic: new ExportPublicDocs(docsDeps),
    allPages: new ListAllPages(docsDeps),
    getPage: new GetPageForEditing(docsDeps),
    createPage: new CreatePage(docsDeps),
    updatePage: new UpdatePage(docsDeps),
    changeStatus: new ChangePageStatus(docsDeps),
    movePage: new MovePage(docsDeps),
    deletePage: new DeletePage(docsDeps),
    listRevisions: new ListRevisions(docsDeps),
    getRevision: new GetRevision(docsDeps),
    restoreRevision: new RestoreRevision(docsDeps),
    updateSettings: new UpdateSiteSettings(docsDeps),
    listUsers: new ListUsers(docsDeps),
    changeRole: new ChangeUserRole(docsDeps),
  };
  return {
    ctx,
    /** Use cases for server-rendered pages (they call these directly, not over HTTP). */
    docs: docsUseCases,
    importCourse: new ImportCourse(docsDeps, new DrizzleCourseWriter(ctx)),
    docsHttp: createDocsController(docsUseCases),
    notes: createNotesController({
      create: new CreateNote(deps),
      list: new ListMyNotes(deps),
      get: new GetNote(deps),
      update: new UpdateNote(deps),
      remove: new DeleteNote(deps),
    }),
  };
}

type Container = ReturnType<typeof build>;
const globalForContainer = globalThis as unknown as { __notesContainer?: Container };

/** Composition root: the only place that knows concrete classes. Built on first use. */
export function getContainer(): Container {
  globalForContainer.__notesContainer ??= build();
  return globalForContainer.__notesContainer;
}
import { javascript } from "@/modules/docs/application/courses/javascript";
import { frontend } from "@/modules/docs/application/courses/frontend";
import { databases } from "@/modules/docs/application/courses/databases";
