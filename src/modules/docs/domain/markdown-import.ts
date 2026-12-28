import type { Block, Inline, InlineText } from "./blocks";

/** Turns Markdown into blocks. Covers what project docs use: headings, paragraphs, lists, code, quotes, tables, rules, inline code/bold/italic/links. */

let counter = 0;
const nextId = () => `md-${++counter}`;

export function parseInline(src: string): Inline[] {
  const out: Inline[] = [];
  const re = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*)|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  const push = (text: string, styles?: Record<string, unknown>) => {
    if (text) out.push(styles ? { type: "text", text, styles } : { type: "text", text });
  };
  for (let m = re.exec(src); m; m = re.exec(src)) {
    push(src.slice(last, m.index));
    if (m[1]) push(m[1].slice(1, -1), { code: true });
    else if (m[2]) push(m[2].slice(2, -2), { bold: true });
    else if (m[3]) push(m[3].slice(1, -1), { italic: true });
    else out.push({ type: "link", href: m[5], content: [{ type: "text", text: m[4] } as InlineText] });
    last = m.index + m[0].length;
  }
  push(src.slice(last));
  return out;
}

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function markdownToBlocks(md: string): Block[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const fence = /^```(\w*)/.exec(line);
    if (fence) {
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) code.push(lines[i]);
      i++;
      blocks.push({ id: nextId(), type: "codeBlock", props: { language: fence[1] || "text" }, content: [{ type: "text", text: code.join("\n") }] });
      continue;
    }
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) {
      // The page title is the first level, so # and ## both become the top in-page level.
      const level = Math.min(Math.max(h[1].length - 1, 1), 3);
      blocks.push({ id: nextId(), type: "heading", props: { level }, content: parseInline(h[2]) });
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) { blocks.push({ id: nextId(), type: "divider" }); i++; continue; }
    const tip = /^> (?:\[!TIP\]|\*\*Tip:\*\*)\s+(.+)$/i.exec(line);
    if (tip) {
      blocks.push({ id: nextId(), type: "callout", props: { kind: "tip" }, content: parseInline(tip[1]) });
      i++;
      continue;
    }
    if (line.startsWith(">")) {
      const q: string[] = [];
      for (; i < lines.length && lines[i].startsWith(">"); i++) q.push(lines[i].replace(/^>\s?/, ""));
      blocks.push({ id: nextId(), type: "quote", content: parseInline(q.join(" ")) });
      continue;
    }
    if (line.includes("|") && /^\s*\|?\s*:?-+:?\s*\|/.test(lines[i + 1] ?? "")) {
      const rows = [cells(line)];
      for (i += 2; i < lines.length && lines[i].includes("|") && lines[i].trim(); i++) rows.push(cells(lines[i]));
      blocks.push({
        id: nextId(),
        type: "table",
        content: { type: "tableContent", headerRows: 1, rows: rows.map((r) => ({ cells: r.map((c) => parseInline(c)) })) } as never,
      });
      continue;
    }
    const li = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(line);
    if (li) {
      const root: Block[] = [];
      const stack: { indent: number; list: Block[] }[] = [{ indent: -1, list: root }];
      for (; i < lines.length; i++) {
        const m = /^(\s*)([-*]|\d+\.)\s+(.*)$/.exec(lines[i]);
        if (!m) break;
        const indent = m[1].length;
        while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
        const task = /^\[( |x)\]\s+(.*)$/i.exec(m[3]);
        const block: Block = {
          id: nextId(),
          type: task ? "checkListItem" : /\d/.test(m[2]) ? "numberedListItem" : "bulletListItem",
          ...(task ? { props: { checked: task[1].toLowerCase() === "x" } } : {}),
          content: parseInline(task ? task[2] : m[3]),
          children: [],
        };
        stack[stack.length - 1].list.push(block);
        stack.push({ indent, list: block.children! });
      }
      blocks.push(...root);
      continue;
    }
    const para: string[] = [];
    for (; i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|>|\s*([-*]|\d+\.)\s)/.test(lines[i]); i++) para.push(lines[i].trim());
    blocks.push({ id: nextId(), type: "paragraph", content: parseInline(para.join(" ")) });
  }
  return blocks;
}
