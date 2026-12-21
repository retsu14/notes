import { checkHealth } from "@/composition/health";

// Public liveness/readiness probe used by Docker healthchecks. Reveals nothing but up/down.
export async function GET() {
  const { ok } = await checkHealth();
  return Response.json({ status: ok ? "ok" : "degraded", db: ok ? "up" : "down" }, { status: ok ? 200 : 503 });
}
