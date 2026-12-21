import "server-only";
import { getActorFromRequest } from "@/shared/infrastructure/auth/auth";
import { createHandler, type Controller } from "@/shared/http/handler";
import { getContainer, reportError } from "./container";

/** `handle(controller)` for route.ts files: signed-in actor required, errors mapped to problem+json. */
export const handle = createHandler({ getActor: getActorFromRequest, onError: reportError });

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
