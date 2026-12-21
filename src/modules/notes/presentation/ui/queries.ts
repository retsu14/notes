"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notesApi } from "./api";

export const notesKeys = {
  all: ["notes"] as const,
  list: () => [...notesKeys.all, "list"] as const,
};

export function useNotesQuery(enabled = true) {
  return useQuery({ queryKey: notesKeys.list(), queryFn: notesApi.list, enabled });
}

function useInvalidatingMutation<TVars, TData>(fn: (vars: TVars) => Promise<TData>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notesKeys.all }),
  });
}

export const useCreateNote = () => useInvalidatingMutation(notesApi.create);
export const useUpdateNote = () =>
  useInvalidatingMutation((v: { id: string; title?: string; body?: string }) =>
    notesApi.update(v.id, { title: v.title, body: v.body }),
  );
export const useDeleteNote = () => useInvalidatingMutation(notesApi.remove);
