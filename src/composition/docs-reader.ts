import "server-only";
import { NotFoundError } from "@/shared/domain/errors";
import { cache } from "react";
import type { Actor } from "@/shared/application/ports";
import { getContainer } from "./container";
import { getCurrentActor } from "./session";

/** The page at a URL for the current viewer, or null when it does not exist or they may not see it. */
export async function getArticle(segments: string[]) {
  const actor = await getCurrentActor();
  return actor ? readArticle(segments, actor) : getPublicArticle(segments.join("/"));
}

// Request-local reuse for anonymous HTML, social tags and JSON-LD.
export const getPublicArticle = cache((path: string) => readArticle(path.split("/"), null));

async function readArticle(segments: string[], actor: Actor | null) {
  const { docs } = getContainer();
  try {
    const [view, settings] = await Promise.all([docs.pageByPath.execute({ segments }, actor), docs.settings.execute(undefined, actor)]);
    return { view, settings };
  } catch (e) {
    // The shared container may originate in a different Next.js route bundle.
    if (e instanceof NotFoundError || (e instanceof Error && "kind" in e && e.kind === "not_found"
      && "code" in e && e.code === "not_found")) return null;
    throw e;
  }
}
