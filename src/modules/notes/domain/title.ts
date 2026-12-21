import { ValidationError } from "@/shared/domain/errors";
import { ValueObject } from "@/shared/domain/value-object";

export const TITLE_MAX = 200;

export class Title extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): Title {
    const value = raw.trim();
    if (value.length === 0) throw ValidationError.field("title", "Title is required");
    if (value.length > TITLE_MAX) {
      throw ValidationError.field("title", `Title must be at most ${TITLE_MAX} characters`);
    }
    return new Title(value);
  }

  get value(): string {
    return this.props.value;
  }
}
