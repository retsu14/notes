import { describe, expect, it } from "vitest";
import { NotFoundError, ValidationError } from "@/shared/domain/errors";
import { makeDeps } from "./testing/in-memory";
import { CreateNote, DeleteNote, GetNote, ListMyNotes, UpdateNote } from "./use-cases";

const alice = { userId: "alice" };
const bob = { userId: "bob" };

function setup() {
  const deps = makeDeps();
  return {
    deps,
    create: new CreateNote(deps),
    list: new ListMyNotes(deps),
    get: new GetNote(deps),
    update: new UpdateNote(deps),
    remove: new DeleteNote(deps),
  };
}

describe("CreateNote", () => {
  it("stores the note for the actor, returns a DTO and publishes note.created", async () => {
    const { create, get, deps } = setup();
    const dto = await create.execute({ title: " Plan ", body: "" }, alice);
    expect(dto).toMatchObject({ title: "Plan", body: "", createdAt: "2026-01-01T00:00:00.000Z" });
    expect(await get.execute({ id: dto.id }, alice)).toEqual(dto);
    expect(deps.events.published.map((e) => e.name)).toEqual(["note.created"]);
  });

  it("rejects an invalid title and stores nothing", async () => {
    const { create, list, deps } = setup();
    await expect(create.execute({ title: "  ", body: "x" }, alice)).rejects.toBeInstanceOf(ValidationError);
    expect(await list.execute(undefined, alice)).toEqual([]);
    expect(deps.events.published).toEqual([]);
  });
});

describe("ListMyNotes", () => {
  it("returns only the actor's notes, newest first", async () => {
    const { create, list, deps } = setup();
    await create.execute({ title: "old", body: "" }, alice);
    deps.clock.set(new Date("2026-01-02T00:00:00Z"));
    await create.execute({ title: "new", body: "" }, alice);
    await create.execute({ title: "bobs", body: "" }, bob);
    const titles = (await list.execute(undefined, alice)).map((n) => n.title);
    expect(titles).toEqual(["new", "old"]);
  });
});

describe("ownership", () => {
  it("answers not found for another user's note (get, update, delete)", async () => {
    const { create, get, update, remove } = setup();
    const { id } = await create.execute({ title: "secret", body: "" }, alice);
    await expect(get.execute({ id }, bob)).rejects.toBeInstanceOf(NotFoundError);
    await expect(update.execute({ id, title: "x" }, bob)).rejects.toBeInstanceOf(NotFoundError);
    await expect(remove.execute({ id }, bob)).rejects.toBeInstanceOf(NotFoundError);
    expect((await get.execute({ id }, alice)).title).toBe("secret");
  });

  it("answers not found for an unknown id and validation for a malformed one", async () => {
    const { get } = setup();
    await expect(get.execute({ id: "11111111-1111-4111-8111-111111111111" }, alice)).rejects.toBeInstanceOf(NotFoundError);
    await expect(get.execute({ id: "nope" }, alice)).rejects.toBeInstanceOf(ValidationError);
  });
});

describe("UpdateNote", () => {
  it("changes the note, bumps updatedAt and publishes note.updated", async () => {
    const { create, update, deps } = setup();
    const { id } = await create.execute({ title: "a", body: "" }, alice);
    deps.clock.set(new Date("2026-02-01T00:00:00Z"));
    const dto = await update.execute({ id, body: "hello" }, alice);
    expect(dto).toMatchObject({ title: "a", body: "hello", updatedAt: "2026-02-01T00:00:00.000Z" });
    expect(deps.events.published.map((e) => e.name)).toEqual(["note.created", "note.updated"]);
  });

  it("does not persist when the new title is invalid", async () => {
    const { create, update, get } = setup();
    const { id } = await create.execute({ title: "keep", body: "" }, alice);
    await expect(update.execute({ id, title: "" }, alice)).rejects.toBeInstanceOf(ValidationError);
    expect((await get.execute({ id }, alice)).title).toBe("keep");
  });
});

describe("DeleteNote", () => {
  it("removes the note and publishes note.deleted", async () => {
    const { create, remove, get, deps } = setup();
    const { id } = await create.execute({ title: "bye", body: "" }, alice);
    await remove.execute({ id }, alice);
    await expect(get.execute({ id }, alice)).rejects.toBeInstanceOf(NotFoundError);
    expect(deps.events.published.map((e) => e.name)).toEqual(["note.created", "note.deleted"]);
  });
});
