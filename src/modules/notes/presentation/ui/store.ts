"use client";

import { create } from "zustand";

/** UI-only state: the unsent draft. Server data (the notes themselves) lives in TanStack Query. */
interface DraftState {
  title: string;
  body: string;
  setDraft: (patch: Partial<Pick<DraftState, "title" | "body">>) => void;
  resetDraft: () => void;
}

export const useDraftStore = create<DraftState>((set) => ({
  title: "",
  body: "",
  setDraft: (patch) => set(patch),
  resetDraft: () => set({ title: "", body: "" }),
}));
