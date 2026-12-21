CREATE TABLE "docs_feedback" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"page_id" uuid NOT NULL,
	"user_id" text,
	"helpful" boolean NOT NULL,
	"comment" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "docs_page_revisions" (
	"id" uuid PRIMARY KEY NOT NULL,
	"page_id" uuid NOT NULL,
	"version" integer NOT NULL,
	"title" varchar(200) NOT NULL,
	"summary" varchar(300) DEFAULT '' NOT NULL,
	"content" jsonb NOT NULL,
	"author_id" text NOT NULL,
	"note" varchar(200) DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "docs_pages" (
	"id" uuid PRIMARY KEY NOT NULL,
	"parent_id" uuid,
	"slug" varchar(80) NOT NULL,
	"title" varchar(200) NOT NULL,
	"summary" varchar(300) DEFAULT '' NOT NULL,
	"content" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"content_text" text DEFAULT '' NOT NULL,
	"visibility" varchar(10) DEFAULT 'public' NOT NULL,
	"status" varchar(12) DEFAULT 'draft' NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"author_id" text NOT NULL,
	"created_at" timestamp with time zone NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	"published_at" timestamp with time zone,
	CONSTRAINT "docs_pages_parent_slug_uq" UNIQUE NULLS NOT DISTINCT("parent_id","slug")
);
--> statement-breakpoint
CREATE TABLE "docs_settings" (
	"id" text PRIMARY KEY NOT NULL,
	"data" jsonb NOT NULL,
	"updated_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "role" text DEFAULT 'student' NOT NULL;--> statement-breakpoint
ALTER TABLE "docs_feedback" ADD CONSTRAINT "docs_feedback_page_id_docs_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."docs_pages"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "docs_page_revisions" ADD CONSTRAINT "docs_page_revisions_page_id_docs_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."docs_pages"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "docs_pages" ADD CONSTRAINT "docs_pages_parent_id_docs_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."docs_pages"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "docs_feedback_page_idx" ON "docs_feedback" USING btree ("page_id");--> statement-breakpoint
CREATE INDEX "docs_revisions_page_idx" ON "docs_page_revisions" USING btree ("page_id","created_at");--> statement-breakpoint
CREATE INDEX "docs_pages_parent_idx" ON "docs_pages" USING btree ("parent_id","position");--> statement-breakpoint
CREATE INDEX "docs_pages_search_idx" ON "docs_pages" USING gin (to_tsvector('simple', "title" || ' ' || "content_text"));