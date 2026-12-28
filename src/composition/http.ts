import "server-only";
import { getActorFromRequest } from "@/shared/infrastructure/auth/auth";
import { createHandlers, type Controller, type PublicController } from "@/shared/http/handler";
import { getContainer, reportError } from "./container";

/** `handle(controller)` for route.ts files: signed-in actor required, errors mapped to problem+json. */
const handlers = createHandlers({ getActor: getActorFromRequest, onError: reportError });
export const handle = handlers.handle;
/** Same, but signed-out readers are allowed (public documentation pages, search). */
export const handlePublic = handlers.handlePublic;

const lazy =
  (pick: (c: ReturnType<typeof getContainer>) => Controller): Controller =>
  (ctx) =>
    pick(getContainer())(ctx);

/** Controllers resolved on first request, so importing a route never opens a database connection. */
export const notesControllers = {
  list: lazy((c) => c.notes.list),
  create: lazy((c) => c.notes.create),
  get: lazy((c) => c.notes.get),
  update: lazy((c) => c.notes.update),
  remove: lazy((c) => c.notes.remove),
};

/** Docs controllers, resolved on first request like the notes ones. */
const docsLazy =
  (pick: (c: ReturnType<typeof getContainer>["docsHttp"]) => Controller): Controller =>
  (ctx) =>
    pick(getContainer().docsHttp)(ctx);

const docsPublicLazy =
  (pick: (c: ReturnType<typeof getContainer>["docsHttp"]["public"]) => PublicController): PublicController =>
  (ctx) =>
    pick(getContainer().docsHttp.public)(ctx);

export const docsControllers = {
  public: {
    navigation: docsPublicLazy((c) => c.navigation),
    view: docsPublicLazy((c) => c.view),
    markdown: docsPublicLazy((c) => c.markdown),
    settings: docsPublicLazy((c) => c.settings),
    search: docsPublicLazy((c) => c.search),
    feedback: docsPublicLazy((c) => c.feedback),
    me: docsPublicLazy((c) => c.me),
  },
  listPages: docsLazy((c) => c.listPages),
  createPage: docsLazy((c) => c.createPage),
  getPage: docsLazy((c) => c.getPage),
  updatePage: docsLazy((c) => c.updatePage),
  deletePage: docsLazy((c) => c.deletePage),
  changeStatus: docsLazy((c) => c.changeStatus),
  movePage: docsLazy((c) => c.movePage),
  listRevisions: docsLazy((c) => c.listRevisions),
  getRevision: docsLazy((c) => c.getRevision),
  restoreRevision: docsLazy((c) => c.restoreRevision),
  updateSettings: docsLazy((c) => c.updateSettings),
  listUsers: docsLazy((c) => c.listUsers),
  changeRole: docsLazy((c) => c.changeRole),
};
