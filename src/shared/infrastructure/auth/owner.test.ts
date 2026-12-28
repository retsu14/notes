import { expect, it } from "vitest";
import { sessionActor } from "./owner";

it("requires both the configured account and admin role", () => {
  const user = { id: "owner", role: "admin" };
  expect(sessionActor(user, "owner").role).toBe("admin");
  expect(sessionActor(user, undefined).role).toBe("student");
  expect(sessionActor(user, "someone-else").role).toBe("student");
  expect(sessionActor({ ...user, role: "teacher" }, "owner").role).toBe("student");
});
