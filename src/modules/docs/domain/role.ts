/** Account roles. Admin runs the site, teachers write and publish, students read. */
export const ROLES = ["admin", "teacher", "student"] as const;
export type Role = (typeof ROLES)[number];

/** Unknown or missing values fall back to the least-privileged role. */
export function parseRole(raw: string | null | undefined): Role {
  return (ROLES as readonly string[]).includes(raw ?? "") ? (raw as Role) : "student";
}

export const isStaff = (role: Role): boolean => role === "admin" || role === "teacher";
export const isAdmin = (role: Role): boolean => role === "admin";
