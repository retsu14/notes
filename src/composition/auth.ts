import "server-only";
import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/shared/infrastructure/auth/auth";

// Resolved per request so importing the route never opens a database connection.
export const authHandlers = {
  GET: (request: Request) => toNextJsHandler(getAuth()).GET(request),
  POST: (request: Request) => toNextJsHandler(getAuth()).POST(request),
};
