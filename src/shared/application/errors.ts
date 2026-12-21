import { AppError } from "@/shared/domain/errors";

export class UnauthorizedError extends AppError {
  constructor(message = "Authentication is required") {
    super("unauthorized", "unauthorized", message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "You are not allowed to do this") {
    super("forbidden", "forbidden", message);
  }
}
