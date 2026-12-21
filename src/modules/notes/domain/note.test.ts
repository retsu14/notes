import { describe, expect, it } from "vitest";
import { ValidationError } from "@/shared/domain/errors";
import { Note } from "./note";
import { noteId } from "./note-id";
import { TITLE_MAX } from "./title";

const id = noteId("0b8f6b3e-5a4c-4a39-9f6e-2d3a1c7b9e10");
const t0 = new Date("2026-01-01T00:00:00Z");
const t1 = new Date("2026-01-02T00:00:00Z");
const make = (over: Partial<Parameters<typeof Note.create>[0]> = {}) =>
  Note.create({ id, ownerId: "u1", title: "Groceries", body: "milk", now: t0, ...over });

describe("Note", () => {
  it("creates with trimmed title and records note.created", () => {
    const note = make({ title: "  Groceries  " });
    expect(note.title.value).toBe("Groceries");
    expect(note.pullEvents()).toEqual([
      { name: "note.created", occurredAt: t0, noteId: id, ownerId: "u1" },
    ]);
  });

  it("pullEvents clears the pending events", () => {
    const note = make();
    note.pullEvents();
    expect(note.pullEvents()).toEqual([]);
  });

  it.each([
    ["empty", "   "],
    ["too long", "x".repeat(TITLE_MAX + 1)],
  ])("rejects a %s title with a validation error on `title`", (_label, title) => {
    expect(() => make({ title })).toThrowError(ValidationError);
    try {
      make({ title });
    } catch (e) {
      expect((e as ValidationError).issues[0].path).toBe("title");
    }
  });

  it("edit changes fields, bumps updatedAt and records note.updated", () => {
    const note = make();
    note.pullEvents();
    note.edit({ title: "Errands" }, t1);
    expect(note.title.value).toBe("Errands");
    expect(note.body.value).toBe("milk");
    expect(note.updatedAt).toEqual(t1);
    expect(note.pullEvents().map((e) => e.name)).toEqual(["note.updated"]);
  });

  it("edit with identical values is a no-op", () => {
    const note = make();
    note.pullEvents();
    note.edit({ title: "Groceries", body: "milk" }, t1);
    expect(note.updatedAt).toEqual(t0);
    expect(note.pullEvents()).toEqual([]);
  });

  it("edit is all-or-nothing when one value is invalid", () => {
    const note = make();
    expect(() => note.edit({ title: "Fine", body: "x".repeat(20_001) }, t1)).toThrowError(ValidationError);
    expect(note.title.value).toBe("Groceries");
  });

  it("knows its owner", () => {
    const note = make();
    expect(note.isOwnedBy("u1")).toBe(true);
    expect(note.isOwnedBy("u2")).toBe(false);
  });

  it("rehydrate round-trips a snapshot without events", () => {
    const note = make();
    const copy = Note.rehydrate(note.toSnapshot());
    expect(copy.toSnapshot()).toEqual(note.toSnapshot());
    expect(copy.pullEvents()).toEqual([]);
  });
});

describe("noteId", () => {
  it("rejects a non-uuid", () => {
    expect(() => noteId("nope")).toThrowError(ValidationError);
  });
});
