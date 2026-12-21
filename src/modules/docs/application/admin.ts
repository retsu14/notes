import type { Actor, UseCase } from "@/shared/application/ports";
import { ConflictError, NotFoundError, ValidationError } from "@/shared/domain/errors";
import { ROLES, type Role } from "../domain/role";
import { parseSettings, type SiteSettings } from "../domain/site-settings";
import { requireAdmin, type DocsDeps } from "./deps";

export class UpdateSiteSettings implements UseCase<Partial<Record<keyof SiteSettings, unknown>>, SiteSettings> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: Partial<Record<keyof SiteSettings, unknown>>, actor: Actor): Promise<SiteSettings> {
    requireAdmin(actor);
    const settings = parseSettings(input);
    await this.d.settings.save(settings);
    return settings;
  }
}

export interface UserDto {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export class ListUsers implements UseCase<void, { users: UserDto[] }> {
  constructor(private readonly d: DocsDeps) {}
  async execute(_input: void, actor: Actor) {
    requireAdmin(actor);
    const users = await this.d.users.list();
    return { users: users.map((u) => ({ ...u, createdAt: u.createdAt.toISOString() })) };
  }
}

export class ChangeUserRole implements UseCase<{ userId: string; role: string }, void> {
  constructor(private readonly d: DocsDeps) {}
  async execute(input: { userId: string; role: string }, actor: Actor): Promise<void> {
    requireAdmin(actor);
    if (!(ROLES as readonly string[]).includes(input.role)) {
      throw ValidationError.field("role", "Role must be admin, teacher or student");
    }
    const role = input.role as Role;
    const user = await this.d.users.find(input.userId);
    if (!user) throw new NotFoundError("User");
    if (user.role === "admin" && role !== "admin" && (await this.d.users.countAdmins()) <= 1) {
      throw new ConflictError("This is the last admin. Make someone else an admin first.");
    }
    await this.d.users.setRole(user.id, role);
  }
}
