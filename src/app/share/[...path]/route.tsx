import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { connection } from "next/server";
import { getPublicArticle } from "@/composition/docs-reader";
import { home, library } from "@/app/_seo";

export async function GET(_request: Request, context: RouteContext<"/share/[...path]">) {
  await connection();
  const { path } = await context.params;
  const key = "/" + path.join("/");
  const article = path[0] === "docs" && path.length > 1 ? await getPublicArticle(path.slice(1).join("/")) : null;
  const title = key === home.path ? home.title : key === library.path ? library.title : article?.view.page.title;
  if (!title) return new Response(null, { status: 404 });
  const subject = article?.view.breadcrumbs[0]?.title;
  const art = await readFile(process.cwd() + "/public/notebook-owl.png");
  const short = title.length > 95 ? title.slice(0, 92) + "…" : title;
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", color: "#fff9ed", background: "linear-gradient(115deg,#241348,#603090)" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={"data:image/png;base64," + art.toString("base64")} alt="" width={798} height={550}
        style={{ position: "absolute", bottom: 0, right: -155 }} />
      <div style={{ display: "flex", position: "absolute", inset: 0, width: "100%", height: "100%", background: "linear-gradient(90deg,#29144e 0%,#36195c 46%,transparent 67%)" }} />
      <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: 753, justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 38 }}>
          <svg width="56" height="56" viewBox="0 0 36 36" fill="#ffe1a0"><path d="M2 8q8 0 15 6v17Q11 26 2 26zm32 0q-8 0-15 6v17q6-5 15-5zM18 12Q14 7 7 6V3q7 1 11 9Zm0 0q4-5 11-6V3q-7 1-11 9Z"/></svg>
          <span style={{ marginLeft: 14 }}>{article?.settings.title ?? "Notebook"}</span>
        </div>
        <div style={{ display: "flex", fontSize: short.length > 58 ? 48 : short.length > 32 ? 61 : 76, letterSpacing: -2, lineHeight: 1.12, overflow: "hidden" }}>{short}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#ffdf94" }}>{subject?.slice(0, 40) || "notes.eliesertajanlangit.com"}</div>
      </div>
    </div>,
    { width: 1200, height: 630, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
