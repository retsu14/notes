import "server-only";
import { NotFoundError } from "@/shared/domain/errors";
import { getEnv } from "@/shared/infrastructure/env";
import { getContainer } from "./container";
import { getCurrentActor } from "./session";

/** The page at a URL for the current viewer, or null when it does not exist or they may not see it. */
export async function getArticle(segments: string[]) {
  const actor = await getCurrentActor();
  const { docs } = getContainer();
  try {
    const [view, settings] = await Promise.all([docs.pageByPath.execute({ segments }, actor), docs.settings.execute(undefined, actor)]);
    return { view, settings };
  } catch (e) {
    if (e instanceof NotFoundError) return null;
    throw e;
  }
}

export function getSiteOrigin(): string {
  return getEnv().BETTER_AUTH_URL.replace(/\/$/, "");
}
