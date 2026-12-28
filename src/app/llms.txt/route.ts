import { getContainer } from "@/composition/container";
import { origin } from "../_seo";
import { connection } from "next/server";

/** Index of the public pages for AI tools (https://llmstxt.org). Public pages only. */
export async function GET() {
  await connection();
  const { docs } = getContainer();
  const [settings, pages] = await Promise.all([docs.settings.execute(undefined, null), docs.exportPublic.execute({ withMarkdown: false })]);
  const lines = [`# ${settings.title}`, "", settings.tagline ? `> ${settings.tagline}` : "", "", "## Pages", ""];
  for (const p of pages) lines.push(`- [${p.title}](${origin}/docs/${p.path})${p.summary ? `: ${p.summary}` : ""}`);
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
