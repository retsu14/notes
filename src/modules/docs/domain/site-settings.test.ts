import { describe, expect, it } from "vitest";
import { ValidationError } from "@/shared/domain/errors";
import { parseSettings } from "./site-settings";

describe("parseSettings", () => {
  it("fills defaults and normalizes", () => {
    const s = parseSettings({ title: " My Docs ", accent: "#ABCDEF" });
    expect(s).toMatchObject({ title: "My Docs", accent: "#abcdef", links: [], announcement: "" });
  });
  it("rejects a bad color, bad link, too many links", () => {
    expect(() => parseSettings({ title: "x", accent: "blue" })).toThrow(ValidationError);
    expect(() => parseSettings({ title: "x", links: [{ label: "a", href: "javascript:alert(1)" }] })).toThrow(/Start with/);
    expect(() => parseSettings({ title: "x", links: [{ label: "a", href: "//evil.test" }] })).toThrow(ValidationError);
    expect(() => parseSettings({ title: "x", links: Array.from({ length: 9 }, () => ({ label: "a", href: "/a" })) })).toThrow(ValidationError);
  });
  it("accepts site-relative and https links", () => {
    expect(parseSettings({ title: "x", links: [{ label: "Home", href: "/" }, { label: "Ext", href: "https://example.com" }] }).links).toHaveLength(2);
  });
});
