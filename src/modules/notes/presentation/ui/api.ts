import type { NoteDto } from "../../application/note-dto";

interface Problem {
  code: string;
  detail?: string;
  issues?: { path: string; message: string }[];
}

/** An error response from the API (RFC 9457 problem+json). */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly problem: Problem,
  ) {
    super(problem.detail ?? problem.code);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "content-type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const problem = (await res.json().catch(() => ({ code: "unknown" }))) as Problem;
    throw new ApiError(res.status, problem);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const notesApi = {
  list: () => request<{ notes: NoteDto[] }>("/api/v1/notes").then((r) => r.notes),
  create: (input: { title: string; body: string }) =>
    request<NoteDto>("/api/v1/notes", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: { title?: string; body?: string }) =>
    request<NoteDto>(`/api/v1/notes/${id}`, { method: "PATCH", body: JSON.stringify(input) }),
  remove: (id: string) => request<void>(`/api/v1/notes/${id}`, { method: "DELETE" }),
};
