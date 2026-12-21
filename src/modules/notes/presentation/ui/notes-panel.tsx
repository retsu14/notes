"use client";

import { ApiError } from "./api";
import { useCreateNote, useDeleteNote, useNotesQuery } from "./queries";
import { useDraftStore } from "./store";

function errorText(error: unknown): string | null {
  if (!error) return null;
  if (error instanceof ApiError) {
    return error.problem.issues?.map((i) => `${i.path}: ${i.message}`).join("; ") || error.message;
  }
  return "Something went wrong";
}

export function NotesPanel() {
  const { data: notes, error: listError, isPending } = useNotesQuery();
  const create = useCreateNote();
  const remove = useDeleteNote();
  const { title, body, setDraft, resetDraft } = useDraftStore();

  return (
    <section className="flex flex-col gap-6">
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          create.mutate({ title, body }, { onSuccess: resetDraft });
        }}
      >
        <input
          aria-label="Title"
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
          placeholder="Title"
          value={title}
          onChange={(e) => setDraft({ title: e.target.value })}
        />
        <textarea
          aria-label="Body"
          className="min-h-24 rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
          placeholder="Body"
          value={body}
          onChange={(e) => setDraft({ body: e.target.value })}
        />
        <button
          type="submit"
          disabled={create.isPending}
          className="self-start rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          Add note
        </button>
        {create.error && (
          <p role="alert" className="text-sm text-red-600">
            {errorText(create.error)}
          </p>
        )}
      </form>

      {listError && (
        <p role="alert" className="text-sm text-red-600">
          {errorText(listError)}
        </p>
      )}
      {isPending ? (
        <p className="text-sm text-zinc-500">Loading…</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {notes?.map((n) => (
            <li key={n.id} className="rounded border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-medium">{n.title}</h2>
                <button
                  className="text-sm text-zinc-500 underline"
                  disabled={remove.isPending}
                  onClick={() => remove.mutate(n.id)}
                >
                  Delete
                </button>
              </div>
              {n.body && <p className="mt-1 whitespace-pre-wrap text-sm text-zinc-600 dark:text-zinc-400">{n.body}</p>}
            </li>
          ))}
          {notes?.length === 0 && <li className="text-sm text-zinc-500">No notes yet.</li>}
        </ul>
      )}
    </section>
  );
}
