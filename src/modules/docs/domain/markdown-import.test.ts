import { describe, expect, it } from "vitest";
import { blocksToMarkdown, extractHeadings, parseBlocks } from "./blocks";
import { markdownToBlocks, parseInline } from "./markdown-import";

describe("markdownToBlocks", () => {
  it("handles headings, paragraphs, lists, code, quote, table and rule", () => {
    const md = ["# Title", "", "Some **bold** and `code` and [a link](/x).", "", "- one", "  - nested", "- two", "", "1. first", "", "```ts", "const a = 1;", "```", "", "> quoted", "", "| a | b |", "| - | - |", "| 1 | 2 |", "", "---"].join("\n");
    const blocks = markdownToBlocks(md);
    expect(blocks.map((b) => b.type)).toEqual(["heading", "paragraph", "bulletListItem", "bulletListItem", "numberedListItem", "codeBlock", "quote", "table", "divider"]);
    expect(blocks[2].children?.[0].type).toBe("bulletListItem");
    expect(() => parseBlocks(blocks)).not.toThrow();
    expect(extractHeadings(blocks)[0].text).toBe("Title");
  });

  it("keeps formatting through a round trip to Markdown", () => {
    const out = blocksToMarkdown(markdownToBlocks("## Hi\n\nA **b** `c`.\n\n```sh\nnpm test\n```"));
    expect(out).toContain("## ");
    expect(out).toContain("**b**");
    expect(out).toContain("npm test");
  });

  it("parses inline styles and links", () => {
    expect(parseInline("a *b* [c](d)")).toEqual([
      { type: "text", text: "a " },
      { type: "text", text: "b", styles: { italic: true } },
      { type: "text", text: " " },
      { type: "link", href: "d", content: [{ type: "text", text: "c" }] },
    ]);
  });
});
