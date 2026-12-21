import { index, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// owner_id is a plain id, not a foreign key to the auth tables: the notes context does not depend on
// how users are stored. Cleaning up a deleted user's notes is a use case, not a cascade.
export const notesTable = pgTable(
  "notes",
  {
    id: uuid("id").primaryKey(),
    ownerId: text("owner_id").notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
  },
  (t) => [index("notes_owner_created_idx").on(t.ownerId, t.createdAt)],
);
