import { z } from "zod";

// Strict: unknown keys are a 422, so a client cannot smuggle fields (ownerId, id, timestamps).
export const createNoteBody = z.strictObject({
  title: z.string(),
  body: z.string().default(""),
});

export const updateNoteBody = z
  .strictObject({
    title: z.string().optional(),
    body: z.string().optional(),
  })
  .refine((v) => v.title !== undefined || v.body !== undefined, {
    message: "Provide title, body, or both",
  });
