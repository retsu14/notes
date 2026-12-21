import { randomUUID } from "node:crypto";
import type { Clock, EventPublisher, IdGenerator } from "@/shared/application/ports";
import type { DomainEvent } from "@/shared/domain/domain-event";

export const systemClock: Clock = { now: () => new Date() };

export const uuidGenerator: IdGenerator = { next: () => randomUUID() };

type Handler = (event: DomainEvent) => Promise<void> | void;

/** In-process publisher. Runs after commit; a failing subscriber is reported, never thrown at the caller. */
export class InProcessEventPublisher implements EventPublisher {
  private handlers = new Map<string, Handler[]>();

  constructor(private readonly onError: (error: unknown) => void) {}

  subscribe(name: string, handler: Handler): void {
    this.handlers.set(name, [...(this.handlers.get(name) ?? []), handler]);
  }

  async publish(events: readonly DomainEvent[]): Promise<void> {
    for (const event of events) {
      for (const handler of this.handlers.get(event.name) ?? []) {
        try {
          await handler(event);
        } catch (error) {
          this.onError(error);
        }
      }
    }
  }
}
