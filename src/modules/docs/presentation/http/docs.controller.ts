import type { PublicUseCase } from "../../application/deps";
import type { UseCase } from "@/shared/application/ports";
import type { Controller, PublicController } from "@/shared/http/handler";
import { parseWith, readJson } from "@/shared/http/parse";
import { ValidationError } from "@/shared/domain/errors";
import { parseRole } from "../../domain/role";
import type { UserDto } from "../../application/admin";
import type { CreatePageInput, UpdatePageInput } from "../../application/authoring";
import type { NavDto, PageDto, PageViewDto, RevisionDto } from "../../application/dto";
import type { SearchInput, SearchResultDto } from "../../application/reading";
import type { SiteSettings } from "../../domain/site-settings";
import {
  createPageBody, feedbackBody, moveBody, roleBody, searchParams, settingsBody, statusBody, updatePageBody,
} from "./docs.schemas";

export interface DocsUseCases {
  navigation: PublicUseCase<void, { tree: NavDto[] }>;
  pageByPath: PublicUseCase<{ segments: string[] }, PageViewDto>;
  markdown: PublicUseCase<{ segments: string[] }, { markdown: string }>;
  settings: PublicUseCase<void, SiteSettings>;
  search: PublicUseCase<SearchInput, { results: SearchResultDto[] }>;
  feedback: PublicUseCase<{ pageId: string; helpful: boolean; comment?: string }, void>;
  allPages: UseCase<void, { tree: NavDto[] }>;
  getPage: UseCase<{ id: string }, { page: PageDto; feedback: { helpful: number; notHelpful: number } }>;
  createPage: UseCase<CreatePageInput, PageDto>;
  updatePage: UseCase<UpdatePageInput, PageDto>;
  changeStatus: UseCase<{ id: string; status: string }, PageDto>;
  movePage: UseCase<{ id: string; parentId: string | null; index: number }, void>;
  deletePage: UseCase<{ id: string }, void>;
  listRevisions: UseCase<{ id: string }, { revisions: RevisionDto[] }>;
  getRevision: UseCase<{ id: string; revisionId: string }, { title: string; summary: string; content: unknown }>;
  restoreRevision: UseCase<{ id: string; revisionId: string }, PageDto>;
  updateSettings: UseCase<Partial<Record<keyof SiteSettings, unknown>>, SiteSettings>;
  listUsers: UseCase<void, { users: UserDto[] }>;
  changeRole: UseCase<{ userId: string; role: string }, void>;
}

const segmentsOf = (request: Request): string[] => {
  const path = new URL(request.url).searchParams.get("path") ?? "";
  const segments = path.split("/").filter(Boolean);
  if (segments.length === 0 || segments.length > 12) throw ValidationError.field("path", "Give the page path, for example architecture/layers");
  return segments;
};

/** Thin HTTP adapters: parse input, call one use case, shape the response. No business rules here. */
export function createDocsController(uc: DocsUseCases) {
  const publicOnes = {
    navigation: (async ({ actor }) => ({ status: 200, body: await uc.navigation.execute(undefined, actor) })) satisfies PublicController,
    view: (async ({ request, actor }) => ({ status: 200, body: await uc.pageByPath.execute({ segments: segmentsOf(request) }, actor) })) satisfies PublicController,
    markdown: (async ({ request, actor }) => ({ status: 200, body: await uc.markdown.execute({ segments: segmentsOf(request) }, actor) })) satisfies PublicController,
    settings: (async ({ actor }) => ({ status: 200, body: await uc.settings.execute(undefined, actor) })) satisfies PublicController,
    search: (async ({ request, actor }) => {
      const params = new URL(request.url).searchParams;
      const input = parseWith(searchParams, {
        query: params.get("q") ?? "",
        subject: params.get("subject") ?? undefined,
      });
      return { status: 200, body: await uc.search.execute(input, actor) };
    }) satisfies PublicController,
    feedback: (async ({ request, actor }) => {
      await uc.feedback.execute(parseWith(feedbackBody, await readJson(request)), actor);
      return { status: 204 };
    }) satisfies PublicController,
    me: (async ({ actor }) => ({
      status: 200,
      body: { user: actor ? { id: actor.userId, role: parseRole(actor.role) } : null },
    })) satisfies PublicController,
  };

  const listPages: Controller = async ({ actor }) => ({ status: 200, body: await uc.allPages.execute(undefined, actor) });
  const createPage: Controller = async ({ request, actor }) => ({
    status: 201,
    body: await uc.createPage.execute(parseWith(createPageBody, await readJson(request)), actor),
  });
  const getPage: Controller = async ({ params, actor }) => ({ status: 200, body: await uc.getPage.execute({ id: params.id }, actor) });
  const updatePage: Controller = async ({ request, params, actor }) => ({
    status: 200,
    body: await uc.updatePage.execute({ id: params.id, ...parseWith(updatePageBody, await readJson(request)) }, actor),
  });
  const deletePage: Controller = async ({ params, actor }) => {
    await uc.deletePage.execute({ id: params.id }, actor);
    return { status: 204 };
  };
  const changeStatus: Controller = async ({ request, params, actor }) => ({
    status: 200,
    body: await uc.changeStatus.execute({ id: params.id, ...parseWith(statusBody, await readJson(request)) }, actor),
  });
  const movePage: Controller = async ({ request, params, actor }) => {
    await uc.movePage.execute({ id: params.id, ...parseWith(moveBody, await readJson(request)) }, actor);
    return { status: 204 };
  };
  const listRevisions: Controller = async ({ params, actor }) => ({ status: 200, body: await uc.listRevisions.execute({ id: params.id }, actor) });
  const getRevision: Controller = async ({ params, actor }) => ({
    status: 200,
    body: await uc.getRevision.execute({ id: params.id, revisionId: params.revisionId }, actor),
  });
  const restoreRevision: Controller = async ({ params, actor }) => ({
    status: 200,
    body: await uc.restoreRevision.execute({ id: params.id, revisionId: params.revisionId }, actor),
  });
  const updateSettings: Controller = async ({ request, actor }) => ({
    status: 200,
    body: await uc.updateSettings.execute(parseWith(settingsBody, await readJson(request)), actor),
  });
  const listUsers: Controller = async ({ actor }) => ({ status: 200, body: await uc.listUsers.execute(undefined, actor) });
  const changeRole: Controller = async ({ request, params, actor }) => {
    await uc.changeRole.execute({ userId: params.id, ...parseWith(roleBody, await readJson(request)) }, actor);
    return { status: 204 };
  };

  return {
    public: publicOnes,
    listPages, createPage, getPage, updatePage, deletePage, changeStatus, movePage,
    listRevisions, getRevision, restoreRevision, updateSettings, listUsers, changeRole,
  };
}
