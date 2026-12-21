import { getContainer } from "@/composition/container";

/** Index of the public pages for AI tools (https://llmstxt.org). Public pages only. */
export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const { docs } = getContainer();
  const [settings, pages] = await Promise.all([docs.settings.execute(undefined, null), docs.exportPublic.execute({ withMarkdown: false })]);
  const lines = [`# ${settings.title}`, "", settings.tagline ? `> ${settings.tagline}` : "", "", "## Pages", ""];
  for (const p of pages) lines.push(`- [${p.title}](${origin}/docs/${p.path})${p.summary ? `: ${p.summary}` : ""}`);
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
