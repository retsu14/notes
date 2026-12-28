import { sql } from "drizzle-orm";
import {
  boolean, index, integer, jsonb, pgTable, text, timestamp, unique, uuid, varchar, type AnyPgColumn,
} from "drizzle-orm/pg-core";

// author_id / user_id are plain ids, not foreign keys into the auth tables: the docs context does not
// depend on how accounts are stored.
export const docsPages = pgTable(
  "docs_pages",
  {
    id: uuid("id").primaryKey(),
    parentId: uuid("parent_id").references((): AnyPgColumn => docsPages.id, { onDelete: "restrict" }),
    slug: varchar("slug", { length: 80 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    summary: varchar("summary", { length: 300 }).notNull().default(""),
    content: jsonb("content").notNull().default([]),
    contentText: text("content_text").notNull().default(""),
    visibility: varchar("visibility", { length: 10 }).notNull().default("public"),
    status: varchar("status", { length: 12 }).notNull().default("draft"),
    position: integer("position").notNull().default(0),
    version: integer("version").notNull().default(1),
    authorId: text("author_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (t) => [
    // Two siblings (or two top-level pages) can never share a slug.
    unique("docs_pages_parent_slug_uq").on(t.parentId, t.slug).nullsNotDistinct(),
    index("docs_pages_parent_idx").on(t.parentId, t.position),
    index("docs_pages_search_idx").using("gin", sql`to_tsvector('simple', ${t.title} || ' ' || ${t.contentText})`),
  ],
);

export const docsPageRevisions = pgTable(
  "docs_page_revisions",
  {
    id: uuid("id").primaryKey(),
    pageId: uuid("page_id").notNull().references(() => docsPages.id, { onDelete: "cascade" }),
    version: integer("version").notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    summary: varchar("summary", { length: 300 }).notNull().default(""),
    content: jsonb("content").notNull(),
    authorId: text("author_id").notNull(),
    note: varchar("note", { length: 200 }).notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
  },
  (t) => [index("docs_revisions_page_idx").on(t.pageId, t.createdAt)],
);

/** One row (id "site") holding the settings JSON. */
export const docsSettings = pgTable("docs_settings", {
  id: text("id").primaryKey(),
  data: jsonb("data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
});

export const docsFeedback = pgTable(
  "docs_feedback",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    pageId: uuid("page_id").notNull().references(() => docsPages.id, { onDelete: "cascade" }),
    userId: text("user_id"),
    helpful: boolean("helpful").notNull(),
    comment: text("comment").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull(),
  },
  (t) => [index("docs_feedback_page_idx").on(t.pageId)],
);
