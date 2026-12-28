import { isAdmin, parseRole, type Role } from "./role";
import type { PageStatus, Visibility } from "./page";

/** Who is looking. `role` is null when signed out. */
export interface Viewer {
  role: Role | null;
}

/** Works with any "who is acting" object that may carry a role string. */
export function viewerOf(actor: { role?: string } | null | undefined): Viewer {
  return { role: actor ? parseRole(actor.role) : null };
}

export const isAdminViewer = (v: Viewer): boolean => v.role !== null && isAdmin(v.role);

/** Admins see everything. Everyone else sees published pages their visibility allows. */
export function canSee(page: { status: PageStatus; visibility: Visibility }, viewer: Viewer): boolean {
  if (isAdminViewer(viewer)) return true;
  if (page.status !== "published") return false;
  if (page.visibility === "public") return true;
  if (page.visibility === "members") return viewer.role !== null;
  return false;
}
