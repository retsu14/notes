import type { ZodType } from "zod";
import { ValidationError } from "@/shared/domain/errors";

/** Parse untrusted input with a Zod schema; failures become a 422 ValidationError. */
export function parseWith<T>(schema: ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  throw new ValidationError(
    "The request is not valid",
    result.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
  );
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw ValidationError.field("body", "Body must be valid JSON");
  }
}
