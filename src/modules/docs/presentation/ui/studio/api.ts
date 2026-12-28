import type { NavDto, PageDto, RevisionDto } from "../../../application/dto";
import type { UserDto } from "../../../application/admin";
import type { Block } from "../../../domain/blocks";
import type { SiteSettings } from "../../../domain/site-settings";

interface Problem {
  code?: string;
  detail?: string;
  issues?: { path: string; message: string }[];
}

export class ApiError extends Error {
  constructor(readonly status: number, readonly problem: Problem) {
    super(problem.issues?.[0]?.message ?? problem.detail ?? problem.code ?? "Request failed");
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { ...init, headers: { "content-type": "application/json", ...init?.headers } });
  if (!res.ok) throw new ApiError(res.status, (await res.json().catch(() => ({}))) as Problem);
  return (res.status === 204 ? undefined : await res.json()) as T;
}
const send = (method: string, body?: unknown): RequestInit => ({ method, body: body === undefined ? undefined : JSON.stringify(body) });

export interface PageEdit {
  title?: string;
  slug?: string;
  summary?: string;
  content?: Block[];
  visibility?: string;
  saveVersion?: boolean;
  note?: string;
}

const base = "/api/v1/docs";
export const studioApi = {
  me: () => request<{ user: { id: string; role: string } | null }>(`${base}/me`).then((r) => r.user),
  tree: () => request<{ tree: NavDto[] }>(`${base}/pages`).then((r) => r.tree),
  page: (id: string) => request<{ page: PageDto; feedback: { helpful: number; notHelpful: number } }>(`${base}/pages/${id}`),
  create: (input: { title: string; parentId?: string | null; slug?: string; visibility?: string }) =>
    request<PageDto>(`${base}/pages`, send("POST", input)),
  update: (id: string, input: PageEdit) => request<PageDto>(`${base}/pages/${id}`, send("PATCH", input)),
  remove: (id: string) => request<void>(`${base}/pages/${id}`, send("DELETE")),
  setStatus: (id: string, status: string) => request<PageDto>(`${base}/pages/${id}/status`, send("POST", { status })),
  move: (id: string, parentId: string | null, index: number) => request<void>(`${base}/pages/${id}/move`, send("POST", { parentId, index })),
  revisions: (id: string) => request<{ revisions: RevisionDto[] }>(`${base}/pages/${id}/revisions`).then((r) => r.revisions),
  restore: (id: string, revisionId: string) => request<PageDto>(`${base}/pages/${id}/revisions/${revisionId}/restore`, send("POST")),
  settings: () => request<SiteSettings>(`${base}/settings`),
  saveSettings: (s: SiteSettings) => request<SiteSettings>(`${base}/settings`, send("PUT", s)),
  users: () => request<{ users: UserDto[] }>(`${base}/users`).then((r) => r.users),
  setRole: (id: string, role: string) => request<void>(`${base}/users/${id}`, send("PATCH", { role })),
};
