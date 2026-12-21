import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import type { Actor } from "@/shared/application/ports";
import { getActorFromHeaders } from "@/shared/infrastructure/auth/auth";

/** The signed-in user for this request, or null. Deduplicated per request. Reads cookies, so call it behind <Suspense>. */
export const getCurrentActor = cache(async (): Promise<Actor | null> => getActorFromHeaders(await headers()));
