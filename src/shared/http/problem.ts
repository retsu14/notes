import { AppError, ValidationError, type ErrorKind, type ValidationIssue } from "@/shared/domain/errors";

/** RFC 9457 problem details. */
export interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  code: string;
  detail?: string;
  issues?: ValidationIssue[];
}

const STATUS: Record<ErrorKind, number> = {
  validation: 422,
  not_found: 404,
  conflict: 409,
  unauthorized: 401,
  forbidden: 403,
};

const TITLE: Record<number, string> = {
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  409: "Conflict",
  422: "Unprocessable Content",
  500: "Internal Server Error",
};

export function toProblem(error: unknown): ProblemDetails {
  if (error instanceof AppError) {
    const status = STATUS[error.kind];
    return {
      type: `about:blank#${error.code}`,
      title: TITLE[status],
      status,
      code: error.code,
      detail: error.message,
      ...(error instanceof ValidationError && error.issues.length ? { issues: error.issues } : {}),
    };
  }
  // Unknown failure: say nothing about the cause. The caller logs the real error.
  return { type: "about:blank#internal_error", title: TITLE[500], status: 500, code: "internal_error" };
}

export function problemResponse(problem: ProblemDetails): Response {
  return new Response(JSON.stringify(problem), {
    status: problem.status,
    headers: { "content-type": "application/problem+json" },
  });
}
