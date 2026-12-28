import { describe, expect, it } from "vitest";
import { ValidationError } from "@/shared/domain/errors";
import { blocksToMarkdown, blocksToText, extractHeadings, parseBlocks, type Block } from "./blocks";

const t = (text: string, styles?: Record<string, unknown>) => ({ type: "text" as const, text, styles });
const sample: Block[] = [
  { id: "1", type: "heading", props: { level: 2 }, content: [t("Layers")] },
  { id: "2", type: "paragraph", content: [t("Use "), t("lint", { code: true }), t(" and "), t("care", { bold: true })] },
  { id: "3", type: "heading", props: { level: 2 }, content: [t("Layers")] },
  { id: "4", type: "bulletListItem", content: [t("one")], children: [{ id: "5", type: "bulletListItem", content: [t("nested")] }] },
  { id: "6", type: "codeBlock", props: { language: "ts" }, content: [t("const a = 1;")] },
  {
    id: "7",
    type: "table",
    content: { type: "tableContent", rows: [{ cells: [[t("A")], { type: "tableCell", content: [t("B")] }] }, { cells: [[t("1")], [t("2")]] }] },
  },
];

describe("parseBlocks", () => {
  it("accepts a list of blocks", () => expect(parseBlocks(sample)).toHaveLength(sample.length));
  it("rejects non-lists, blocks without id/type, and oversized pages", () => {
    expect(() => parseBlocks({})).toThrow(ValidationError);
    expect(() => parseBlocks([{ type: "paragraph" }])).toThrow(ValidationError);
    expect(() => parseBlocks([null])).toThrow(ValidationError);
    const huge = Array.from({ length: 2001 }, (_, i) => ({ id: String(i), type: "paragraph" }));
    expect(() => parseBlocks(huge)).toThrow(/at most 2000/);
  });
});

describe("blocksToText", () => {
  it("joins block text, children and table cells", () => {
    const text = blocksToText(sample);
    expect(text).toContain("Use lint and care");
    expect(text).toContain("nested");
    expect(text).toContain("A B");
  });
});

describe("extractHeadings", () => {
  it("gives duplicate headings unique ids", () => {
    expect(extractHeadings(sample)).toEqual([
      { id: "layers", level: 2, text: "Layers" },
      { id: "layers-1", level: 2, text: "Layers" },
    ]);
  });
});

describe("blocksToMarkdown", () => {
  it("renders headings, inline styles, lists, code and tables", () => {
    const md = blocksToMarkdown(sample);
    expect(md).toContain("### Layers"); // level 2 under the # page title
    expect(md).toContain("Use `lint` and **care**");
    expect(md).toContain("- one\n  - nested");
    expect(md).toContain("```ts\nconst a = 1;\n```");
    expect(md).toContain("| A | B |\n| --- | --- |\n| 1 | 2 |");
  });
});
