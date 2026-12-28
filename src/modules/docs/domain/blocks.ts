import { ValidationError } from "@/shared/domain/errors";
import { slugify } from "./slug";

/**
 * Page content is a list of blocks in the editor's JSON shape. The domain only relies on the few fields
 * it needs (type, props, content, children); anything else is carried along untouched.
 */
export interface InlineText {
  type: "text";
  text: string;
  styles?: Record<string, unknown>;
}
export interface InlineLink {
  type: "link";
  href: string;
  content: InlineText[];
}
export type Inline = InlineText | InlineLink;

export interface TableCell {
  type?: "tableCell";
  content: Inline[];
}
export interface TableContent {
  type: "tableContent";
  rows: { cells: (Inline[] | TableCell)[] }[];
}

export interface Block {
  id: string;
  type: string;
  props?: Record<string, unknown>;
  content?: Inline[] | TableContent;
  children?: Block[];
}

export const MAX_BLOCKS = 2000;
export const MAX_CONTENT_BYTES = 512 * 1024;

/** Checks that unknown JSON is a usable block list. Throws a ValidationError otherwise. */
export function parseBlocks(raw: unknown): Block[] {
  if (!Array.isArray(raw)) throw ValidationError.field("content", "Content must be a list of blocks");
  let count = 0;
  const walk = (list: unknown[], depth: number): void => {
    if (depth > 12) throw ValidationError.field("content", "Blocks are nested too deeply");
    for (const b of list) {
      if (typeof b !== "object" || b === null) throw ValidationError.field("content", "Every block must be an object");
      const block = b as Record<string, unknown>;
      if (typeof block.id !== "string" || typeof block.type !== "string") {
        throw ValidationError.field("content", "Every block needs an id and a type");
      }
      if (++count > MAX_BLOCKS) throw ValidationError.field("content", `A page can have at most ${MAX_BLOCKS} blocks`);
      if (Array.isArray(block.children)) walk(block.children, depth + 1);
    }
  };
  walk(raw, 0);
  if (JSON.stringify(raw).length > MAX_CONTENT_BYTES) {
    throw ValidationError.field("content", "This page is too large; split it into several pages");
  }
  return raw as Block[];
}

const isTable = (c: Block["content"]): c is TableContent =>
  !!c && !Array.isArray(c) && (c as TableContent).type === "tableContent";

function inlineText(content: Inline[] | undefined): string {
  return (content ?? []).map((i) => (i.type === "link" ? inlineText(i.content) : i.text)).join("");
}

function cellInline(cell: Inline[] | TableCell): Inline[] {
  return Array.isArray(cell) ? cell : cell.content;
}

/** The text a block shows, without its children. */
export function blockText(block: Block): string {
  if (isTable(block.content)) {
    return block.content.rows.map((r) => r.cells.map((c) => inlineText(cellInline(c))).join(" ")).join("\n");
  }
  return inlineText(block.content as Inline[] | undefined);
}

/** Plain text of a whole page, used for search and previews. */
export function blocksToText(blocks: readonly Block[]): string {
  const lines: string[] = [];
  const walk = (list: readonly Block[]) => {
    for (const b of list) {
      const t = blockText(b);
      if (t) lines.push(t);
      if (b.children?.length) walk(b.children);
    }
  };
  walk(blocks);
  return lines.join("\n");
}

export interface Heading {
  id: string;
  level: number;
  text: string;
}

/** Headings with unique anchor ids. The renderer uses the same function, so TOC links always match. */
export function extractHeadings(blocks: readonly Block[]): Heading[] {
  const seen = new Map<string, number>();
  const out: Heading[] = [];
  const walk = (list: readonly Block[]) => {
    for (const b of list) {
      if (b.type === "heading") {
        const text = blockText(b).trim();
        if (text) {
          const base = slugify(text) || "section";
          const n = seen.get(base) ?? 0;
          seen.set(base, n + 1);
          const level = Math.min(Math.max(Number(b.props?.level ?? 1), 1), 3);
          out.push({ id: n === 0 ? base : `${base}-${n}`, level, text });
        }
      }
      if (b.children?.length) walk(b.children);
    }
  };
  walk(blocks);
  return out;
}

function inlineMarkdown(content: Inline[] | undefined): string {
  return (content ?? [])
    .map((i) => {
      if (i.type === "link") return `[${inlineMarkdown(i.content)}](${i.href})`;
      let t = i.text;
      if (!t) return "";
      if (i.styles?.code) t = `\`${t}\``;
      if (i.styles?.bold) t = `**${t}**`;
      if (i.styles?.italic) t = `*${t}*`;
      if (i.styles?.strike) t = `~~${t}~~`;
      return t;
    })
    .join("");
}

/** Markdown for a whole page: the "Copy as Markdown" button and llms.txt. */
export function blocksToMarkdown(blocks: readonly Block[]): string {
  let n = 0;
  const walk = (list: readonly Block[], indent: string): string[] => {
    const out: string[] = [];
    for (const b of list) {
      const text = inlineMarkdown(Array.isArray(b.content) ? b.content : undefined);
      n = b.type === "numberedListItem" ? n + 1 : 0;
      switch (b.type) {
        case "heading":
          out.push(`${"#".repeat(Math.min(Math.max(Number(b.props?.level ?? 1), 1), 3) + 1) /* the page title is the #, as on the page */} ${text}`, "");
          break;
        case "bulletListItem":
          out.push(`${indent}- ${text}`);
          break;
        case "numberedListItem":
          out.push(`${indent}${n}. ${text}`);
          break;
        case "checkListItem":
          out.push(`${indent}- [${b.props?.checked ? "x" : " "}] ${text}`);
          break;
        case "quote":
          out.push(`> ${text}`, "");
          break;
        case "callout":
          out.push(`> **${String(b.props?.kind ?? "note")}:** ${text}`, "");
          break;
        case "divider":
          out.push("---", "");
          break;
        case "codeBlock":
          out.push("```" + String(b.props?.language ?? ""), blockText(b), "```", "");
          break;
        case "image":
          out.push(`![${String(b.props?.caption ?? "")}](${String(b.props?.url ?? "")})`, "");
          break;
        case "table":
          if (isTable(b.content)) {
            const rows = b.content.rows.map((r) => r.cells.map((c) => inlineMarkdown(cellInline(c)).replace(/\|/g, "\\|")));
            if (rows.length) {
              out.push(`| ${rows[0].join(" | ")} |`, `| ${rows[0].map(() => "---").join(" | ")} |`);
              for (const r of rows.slice(1)) out.push(`| ${r.join(" | ")} |`);
              out.push("");
            }
          }
          break;
        default:
          if (text) out.push(text, "");
      }
      if (b.children?.length) out.push(...walk(b.children, indent + "  "));
    }
    return out;
  };
  return walk(blocks, "").join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
