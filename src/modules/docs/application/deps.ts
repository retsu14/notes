import type { Bundle } from "./courses/catalog";
import type { Actor, Clock, EventPublisher, IdGenerator, TransactionManager } from "@/shared/application/ports";
import { ForbiddenError } from "@/shared/application/errors";
import { isAdmin, parseRole } from "../domain/role";
import type {
  FeedbackRepository,
  PageRepository,
  PageSearch,
  RevisionRepository,
  SettingsRepository,
  UserDirectory,
} from "../domain/ports";

export interface DocsDeps {
  courses?: Bundle[];
  pages: PageRepository;
  revisions: RevisionRepository;
  settings: SettingsRepository;
  feedback: FeedbackRepository;
  search: PageSearch;
  users: UserDirectory;
  clock: Clock;
  ids: IdGenerator;
  tx: TransactionManager;
  events: EventPublisher;
}

/** A use case that signed-out readers may call; the use case decides what they may see. */
export interface PublicUseCase<TInput, TOutput> {
  execute(input: TInput, actor: Actor | null): Promise<TOutput>;
}

export function requireAdmin(actor: Actor): void {
  if (!isAdmin(parseRole(actor.role))) throw new ForbiddenError("Only admins can do this");
}
