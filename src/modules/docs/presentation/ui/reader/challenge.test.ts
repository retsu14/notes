import { expect, it } from "vitest";
import type { NavDto } from "../../../application/dto";
import { challengePages, question } from "./challenge";

function page(title: string, changes: Partial<NavDto> = {}): NavDto {
  return { id: title, title, summary: "Clue for " + title, path: title, status: "published",
    visibility: "public", parentId: null, children: [], updatedAt: "", ...changes };
}

it("skips drafts, private branches, missing clues and duplicate choices", () => {
  const pages = challengePages([page("Draft", { status: "draft" }),
    page("Private", { visibility: "staff", children: [page("Hidden")] }),
    page("Blank", { summary: " " }), page("Art"), page("ART"), page("Again", { summary: "Clue for Art" })]);
  expect(pages.map(p => p.title)).toEqual(["Art"]);
  expect(question(pages, 0)).toBeNull();
});

it("includes one correct answer and cycles through every eligible lesson", () => {
  for (const size of [2,3,5]) {
    const pages = Array.from({ length: size }, (_, i) => page(String(i)));
    const questions = pages.map((_, i) => question(pages, i)!);
    expect(new Set(questions.map(q => q.answer)).size).toBe(size);
    for (const q of questions) {
      expect(q.choices.filter(n => n === q.answer)).toHaveLength(1);
      expect(new Set(q.choices).size).toBe(Math.min(3, size));
    }
  }
});
