import { authHandlers } from "@/composition/auth";

// Better Auth endpoints (sign-up, sign-in, sign-out, session) under /api/auth/*.
export const GET = authHandlers.GET;
export const POST = authHandlers.POST;
