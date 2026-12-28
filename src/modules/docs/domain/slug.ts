import { ValidationError } from "@/shared/domain/errors";
import { ValueObject } from "@/shared/domain/value-object";

export const SLUG_MAX = 80;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Paths the app itself uses under /docs. */
const RESERVED = new Set(["search", "new", "api"]);

export class Slug extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): Slug {
    const value = raw.trim().toLowerCase();
    if (!value) throw ValidationError.field("slug", "Slug is required");
    if (value.length > SLUG_MAX) throw ValidationError.field("slug", `Slug must be at most ${SLUG_MAX} characters`);
    if (!SLUG.test(value)) {
      throw ValidationError.field("slug", "Use lowercase letters, numbers and single hyphens, for example get-started");
    }
    if (RESERVED.has(value)) throw ValidationError.field("slug", `"${value}" is reserved`);
    return new Slug(value);
  }

  /** "Layers & the dependency rule" -> "layers-the-dependency-rule". Falls back to "page". */
  static fromTitle(title: string): Slug {
    const base = slugify(title).slice(0, SLUG_MAX).replace(/-+$/, "");
    const value = base && !RESERVED.has(base) ? base : "page";
    return new Slug(value);
  }

  get value(): string {
    return this.props.value;
  }
}

export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
