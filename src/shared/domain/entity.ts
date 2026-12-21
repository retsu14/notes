import type { DomainEvent } from "./domain-event";

export abstract class Entity<TId extends string> {
  protected constructor(readonly id: TId) {}

  equals(other: Entity<TId> | null | undefined): boolean {
    return !!other && other.constructor === this.constructor && other.id === this.id;
  }
}

/** Consistency boundary. Change state only through its methods; reference other aggregates by id. */
export abstract class AggregateRoot<TId extends string> extends Entity<TId> {
  private events: DomainEvent[] = [];

  protected record(event: DomainEvent): void {
    this.events.push(event);
  }

  /** Returns the pending events and clears them. Call after the aggregate is saved. */
  pullEvents(): DomainEvent[] {
    const pending = this.events;
    this.events = [];
    return pending;
  }
}
