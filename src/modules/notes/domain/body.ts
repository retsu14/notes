import { ValidationError } from "@/shared/domain/errors";
import { ValueObject } from "@/shared/domain/value-object";

export const BODY_MAX = 20_000;

export class Body extends ValueObject<{ value: string }> {
  private constructor(value: string) {
    super({ value });
  }

  static create(raw: string): Body {
    if (raw.length > BODY_MAX) {
      throw ValidationError.field("body", `Body must be at most ${BODY_MAX} characters`);
    }
    return new Body(raw);
  }

  get value(): string {
    return this.props.value;
  }
}
