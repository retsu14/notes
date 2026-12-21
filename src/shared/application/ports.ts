import type { DomainEvent } from "@/shared/domain/domain-event";

/** Who is performing the use case. Resolved by the presentation layer, checked by use cases. */
export interface Actor {
  readonly userId: string;
  /** Account role ("admin" | "teacher" | "student"); modules interpret it. */
  readonly role?: string;
}

export interface UseCase<TInput, TOutput> {
  execute(input: TInput, actor: Actor): Promise<TOutput>;
}

export interface Clock {
  now(): Date;
}

export interface IdGenerator {
  next(): string;
}

/** Everything inside `run` commits or rolls back together. */
export interface TransactionManager {
  run<T>(work: () => Promise<T>): Promise<T>;
}

/** Called after the transaction commits. */
export interface EventPublisher {
  publish(events: readonly DomainEvent[]): Promise<void>;
}
