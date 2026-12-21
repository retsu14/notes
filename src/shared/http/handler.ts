import type { Actor } from "@/shared/application/ports";
import { UnauthorizedError } from "@/shared/application/errors";
import { problemResponse, toProblem } from "./problem";

export interface HttpResult {
  status: number;
  body?: unknown;
}

export interface HttpContext {
  request: Request;
  params: Record<string, string>;
  actor: Actor;
}

export type Controller = (ctx: HttpContext) => Promise<HttpResult>;

/** Like HttpContext, but the reader may be signed out (`actor` is null). */
export interface PublicHttpContext extends Omit<HttpContext, "actor"> {
  actor: Actor | null;
}

export type PublicController = (ctx: PublicHttpContext) => Promise<HttpResult>;

export interface HandlerDeps {
  /** Resolves the signed-in user from the request, or null when signed out. */
  getActor(request: Request): Promise<Actor | null>;
  /** Receives every non-AppError failure; the client only ever sees a generic 500. */
  onError(error: unknown): void;
}

interface RouteContext {
  params: Promise<Record<string, string>>;
}

/** Builds `handle(controller)` and `handlePublic(controller)`: resolve the actor, run the controller, map errors to problem+json. */
export function createHandlers(deps: HandlerDeps) {
  function wrap(requireActor: boolean, controller: PublicController) {
    return async (request: Request, route?: RouteContext): Promise<Response> => {
      try {
        const actor = await deps.getActor(request);
        if (!actor && requireActor) throw new UnauthorizedError();
        const params = route ? await route.params : {};
        const result = await controller({ request, params, actor });
        if (result.body === undefined) return new Response(null, { status: result.status });
        return Response.json(result.body, { status: result.status });
      } catch (error) {
        // Next uses thrown signals (prerender bail-out, redirect, not-found) for control flow; they are not failures.
        if (isFrameworkSignal(error)) throw error;
        const problem = toProblem(error);
        if (problem.status === 500) deps.onError(error);
        return problemResponse(problem);
      }
    };
  }
  return {
    /** Signed-in actor required. */
    handle: (controller: Controller) => wrap(true, controller as unknown as PublicController),
    /** Signed-out readers allowed; the use case decides what they may see. */
    handlePublic: (controller: PublicController) => wrap(false, controller),
  };
}

/** Kept for existing callers: the signed-in-only handler. */
export function createHandler(deps: HandlerDeps) {
  return createHandlers(deps).handle;
}

function isFrameworkSignal(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const e = error as { digest?: unknown; message?: unknown };
  return typeof e.digest === "string" || (typeof e.message === "string" && e.message.includes("bail out of prerendering"));
}
