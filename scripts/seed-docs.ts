/**
 * Fills the LOCAL database with the project's own Markdown docs so the site is not empty.
 * Run: npx tsx scripts/seed-docs.ts      Skips when pages already exist. Refuses any non-local database.
 */
import { readFileSync } from "node:fs";
import { ChangePageStatus, CreatePage } from "../src/modules/docs/application/authoring";
import type { DocsDeps } from "../src/modules/docs/application/deps";
import { markdownToBlocks } from "../src/modules/docs/domain/markdown-import";
import {
  DrizzleFeedbackRepository, DrizzlePageRepository, DrizzlePageSearch, DrizzleRevisionRepository,
  DrizzleSettingsRepository, DrizzleUserDirectory,
} from "../src/modules/docs/infrastructure/db/drizzle-docs-repositories";
import { createDb } from "../src/shared/infrastructure/db/create-db";
import { assertLocalDatabase } from "../src/shared/infrastructure/db/local-guard";
import { InProcessEventPublisher, systemClock, uuidGenerator } from "../src/shared/infrastructure/system";

process.loadEnvFile(".env.development"); // the local Docker database only
const url = process.env.DATABASE_URL ?? "";
assertLocalDatabase(url);

const ctx = createDb(url);
const deps: DocsDeps = {
  pages: new DrizzlePageRepository(ctx),
  revisions: new DrizzleRevisionRepository(ctx),
  settings: new DrizzleSettingsRepository(ctx),
  feedback: new DrizzleFeedbackRepository(ctx),
  search: new DrizzlePageSearch(ctx),
  users: new DrizzleUserDirectory(ctx),
  clock: systemClock,
  ids: uuidGenerator,
  tx: ctx,
  events: new InProcessEventPublisher((e) => console.error(e)),
};
const actor = { userId: "seed", role: "admin" };
const create = new CreatePage(deps);
const publish = new ChangePageStatus(deps);

function body(file: string): { title: string; summary: string; content: ReturnType<typeof markdownToBlocks> } {
  const md = readFileSync(file, "utf8");
  const title = /^#\s+(.+)$/m.exec(md)?.[1].trim() ?? file;
  const rest = md.replace(/^#\s+.+\n/, "");
  const first = rest.split(/\n\s*\n/).find((p) => p.trim() && !/^[#>|`\-*\d]/.test(p.trim()));
  return { title, summary: (first ?? "").replace(/`/g, "").replace(/\s+/g, " ").slice(0, 240), content: markdownToBlocks(rest) };
}

async function add(file: string, parentId: string | null, over: { title?: string; slug?: string } = {}) {
  const b = body(file);
  const page = await create.execute({ parentId, title: over.title ?? b.title, slug: over.slug, summary: b.summary, content: b.content, visibility: "public" }, actor);
  await publish.execute({ id: page.id, status: "published" }, actor);
  console.log("created", page.path);
  return page;
}

async function main() {
  try {
    if ((await deps.pages.findAllNodes()).length > 0) {
      console.log("Pages already exist; nothing to do.");
    } else {
      const arch = await add("docs/architecture/README.md", null, { title: "Architecture", slug: "architecture" });
      await add("docs/architecture/adr/0001-clean-architecture-ddd.md", arch.id, { title: "ADR 0001: Clean Architecture and DDD", slug: "adr-0001" });
      const agents = await create.execute(
        { title: "Working with agents", slug: "agents", summary: "How people and AI agents work in this repository: rules, handoffs, delegation and rollback.", content: [], visibility: "public" },
        actor,
      );
      await publish.execute({ id: agents.id, status: "published" }, actor);
      for (const [f, title] of [
        ["sop", "Standard steps"], ["heuristics", "When to ask and when to act"], ["delegation", "Delegating to agents"],
        ["handoff", "Handing work over"], ["runbooks", "Runbooks"], ["rollback", "Rolling back"], ["guardrails", "Guardrails"],
      ] as const) await add(`docs/agents/${f}.md`, agents.id, { title, slug: f });
    }
  } finally {
    await ctx.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
