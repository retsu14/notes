import type { UseCase } from "@/shared/application/ports";
import type { Controller } from "@/shared/http/handler";
import { parseWith, readJson } from "@/shared/http/parse";
import type { NoteDto } from "../../application/note-dto";
import { createNoteBody, updateNoteBody } from "./notes.schemas";

export interface NotesUseCases {
  create: UseCase<{ title: string; body: string }, NoteDto>;
  list: UseCase<void, NoteDto[]>;
  get: UseCase<{ id: string }, NoteDto>;
  update: UseCase<{ id: string; title?: string; body?: string }, NoteDto>;
  remove: UseCase<{ id: string }, void>;
}

/** Thin HTTP adapters: parse input, call one use case, shape the response. No business rules here. */
export function createNotesController(uc: NotesUseCases) {
  const list: Controller = async ({ actor }) => ({
    status: 200,
    body: { notes: await uc.list.execute(undefined, actor) },
  });

  const create: Controller = async ({ request, actor }) => {
    const input = parseWith(createNoteBody, await readJson(request));
    return { status: 201, body: await uc.create.execute(input, actor) };
  };

  const get: Controller = async ({ params, actor }) => ({
    status: 200,
    body: await uc.get.execute({ id: params.id }, actor),
  });

  const update: Controller = async ({ request, params, actor }) => {
    const input = parseWith(updateNoteBody, await readJson(request));
    return { status: 200, body: await uc.update.execute({ id: params.id, ...input }, actor) };
  };

  const remove: Controller = async ({ params, actor }) => {
    await uc.remove.execute({ id: params.id }, actor);
    return { status: 204 };
  };

  return { list, create, get, update, remove };
}
