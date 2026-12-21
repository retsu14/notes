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

export interface HandlerDeps {
  /** Resolves the signed-in user from the request, or null when signed out. */
  getActor(request: Request): Promise<Actor | null>;
  /** Receives every non-AppError failure; the client only ever sees a generic 500. */
  onError(error: unknown): void;
}

interface RouteContext {
  params: Promise<Record<string, string>>;
}

/** Builds `handle(controller)`: resolves the actor, runs the controller, maps errors to problem+json. */
export function createHandler(deps: HandlerDeps) {
  return function handle(controller: Controller) {
    return async (request: Request, route?: RouteContext): Promise<Response> => {
      try {
        const actor = await deps.getActor(request);
        if (!actor) throw new UnauthorizedError();
        const params = route ? await route.params : {};
        const result = await controller({ request, params, actor });
        if (result.body === undefined) return new Response(null, { status: result.status });
        return Response.json(result.body, { status: result.status });
      } catch (error) {
        const problem = toProblem(error);
        if (problem.status === 500) deps.onError(error);
        return problemResponse(problem);
      }
    };
  };
}
