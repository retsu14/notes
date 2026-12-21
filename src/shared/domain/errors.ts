export type ErrorKind =
  | "validation"
  | "not_found"
  | "conflict"
  | "unauthorized"
  | "forbidden";

export interface ValidationIssue {
  path: string;
  message: string;
}

/** Root of every error the domain and application layers raise on purpose. */
export class AppError extends Error {
  constructor(
    readonly kind: ErrorKind,
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class ValidationError extends AppError {
  constructor(
    message: string,
    readonly issues: ValidationIssue[] = [],
  ) {
    super("validation", "validation_failed", message);
  }

  static field(path: string, message: string): ValidationError {
    return new ValidationError(message, [{ path, message }]);
  }
}

export class NotFoundError extends AppError {
  constructor(what: string) {
    super("not_found", "not_found", `${what} was not found`);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super("conflict", "conflict", message);
  }
}
