import { describe, expect, it, vi } from "vitest";
import { ConflictError, NotFoundError, ValidationError } from "@/shared/domain/errors";
import { ForbiddenError } from "@/shared/application/errors";
import { createHandler } from "./handler";

const request = new Request("http://localhost/api/v1/x");

function setup(actor: { userId: string } | null = { userId: "u1" }) {
  const onError = vi.fn();
  const handle = createHandler({ getActor: async () => actor, onError });
  return { handle, onError };
}

describe("createHandler", () => {
  it("returns the controller result as JSON", async () => {
    const { handle } = setup();
    const res = await handle(async () => ({ status: 201, body: { ok: true } }))(request);
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("returns an empty body for 204", async () => {
    const { handle } = setup();
    const res = await handle(async () => ({ status: 204 }))(request);
    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");
  });

  it("passes awaited route params and the actor to the controller", async () => {
    const { handle } = setup();
    const controller = vi.fn(async () => ({ status: 200 }));
    await handle(controller)(request, { params: Promise.resolve({ id: "abc" }) });
    expect(controller).toHaveBeenCalledWith(
      expect.objectContaining({ params: { id: "abc" }, actor: { userId: "u1" } }),
    );
  });

  it("answers 401 problem+json when signed out, without running the controller", async () => {
    const { handle } = setup(null);
    const controller = vi.fn();
    const res = await handle(controller)(request);
    expect(res.status).toBe(401);
    expect(res.headers.get("content-type")).toBe("application/problem+json");
    expect(controller).not.toHaveBeenCalled();
  });

  it.each([
    [new ValidationError("bad", [{ path: "title", message: "required" }]), 422],
    [new NotFoundError("Note"), 404],
    [new ConflictError("dup"), 409],
    [new ForbiddenError(), 403],
  ])("maps %s to its HTTP status", async (error, status) => {
    const { handle, onError } = setup();
    const res = await handle(async () => {
      throw error;
    })(request);
    expect(res.status).toBe(status);
    expect(onError).not.toHaveBeenCalled();
  });

  it("includes validation issues in the problem body", async () => {
    const { handle } = setup();
    const res = await handle(async () => {
      throw ValidationError.field("title", "Title is required");
    })(request);
    const body = await res.json();
    expect(body.issues).toEqual([{ path: "title", message: "Title is required" }]);
    expect(body.code).toBe("validation_failed");
  });

  it("hides the cause of unexpected failures and reports them once", async () => {
    const { handle, onError } = setup();
    const cause = new Error("connection string postgres://secret");
    const res = await handle(async () => {
      throw cause;
    })(request);
    const text = await res.text();
    expect(res.status).toBe(500);
    expect(text).not.toContain("secret");
    expect(onError).toHaveBeenCalledExactlyOnceWith(cause);
  });
});
