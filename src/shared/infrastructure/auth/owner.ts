import type { Actor } from "@/shared/application/ports";

/** A stored role alone never grants editing rights, even on an existing session. */
export function sessionActor(user: { id: string; role?: unknown }, ownerId?: string): Actor {
  const owner = ownerId && user.id === ownerId && user.role === "admin";
  return { userId: user.id, role: owner ? "admin" : "student" };
}
