import { z } from "zod";

// Strict: unknown keys are a 422. Business rules (lengths, slug format) live in the domain.
const content = z.array(z.looseObject({ id: z.string(), type: z.string() }));

export const searchParams = z.object({
  query: z.string(),
  subject: z.string().min(1).max(80).optional(),
});

export const createPageBody = z.strictObject({
  parentId: z.uuid().nullable().optional(),
  title: z.string(),
  slug: z.string().optional(),
  summary: z.string().optional(),
  content: content.optional(),
  visibility: z.string().optional(),
});

export const updatePageBody = z
  .strictObject({
    title: z.string().optional(),
    slug: z.string().optional(),
    summary: z.string().optional(),
    content: content.optional(),
    visibility: z.string().optional(),
    saveVersion: z.boolean().optional(),
    note: z.string().optional(),
  })
  .refine((v) => Object.keys(v).some((k) => k !== "saveVersion" && k !== "note"), { message: "Nothing to change" });

export const statusBody = z.strictObject({ status: z.string() });
export const moveBody = z.strictObject({ parentId: z.uuid().nullable(), index: z.number().int() });
export const feedbackBody = z.strictObject({ pageId: z.uuid(), helpful: z.boolean(), comment: z.string().optional() });
export const roleBody = z.strictObject({ role: z.string() });

export const settingsBody = z.strictObject({
  title: z.string(),
  tagline: z.string().optional(),
  announcement: z.string().optional(),
  accent: z.string(),
  links: z.array(z.strictObject({ label: z.string(), href: z.string() })).optional(),
  footer: z.string().optional(),
});
