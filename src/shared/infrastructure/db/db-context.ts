import { AsyncLocalStorage } from "node:async_hooks";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type { TransactionManager } from "@/shared/application/ports";

export type Database = PgDatabase<PgQueryResultHKT>;

/**
 * Holds the connection. Repositories read `.db`, which is the open transaction while
 * `run()` is active and the plain connection otherwise, so use cases never pass a handle around.
 */
export class DbContext implements TransactionManager {
  private readonly scope = new AsyncLocalStorage<Database>();

  constructor(
    private readonly base: Database,
    private readonly closeFn: () => Promise<void> = async () => {},
  ) {}

  get db(): Database {
    return this.scope.getStore() ?? this.base;
  }

  async run<T>(work: () => Promise<T>): Promise<T> {
    if (this.scope.getStore()) return work(); // already inside a transaction
    return this.base.transaction((tx) => this.scope.run(tx, work));
  }

  close(): Promise<void> {
    return this.closeFn();
  }
}
