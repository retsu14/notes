import { getContainer } from "@/composition/container";
import { origin } from "../_seo";
import { connection } from "next/server";

/** Every public page as one Markdown document. */
export async function GET() {
  await connection();
  const { docs } = getContainer();
  const [settings, pages] = await Promise.all([docs.settings.execute(undefined, null), docs.exportPublic.execute({ withMarkdown: true })]);
  const body = pages.map((p) => `# ${p.title}\n\nSource: ${origin}/docs/${p.path}\n\n${p.summary ? `${p.summary}\n\n` : ""}${p.markdown}`);
  return new Response(`# ${settings.title}\n\n${body.join("\n\n---\n\n")}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
