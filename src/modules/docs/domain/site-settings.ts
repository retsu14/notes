import { ValidationError } from "@/shared/domain/errors";

export interface NavLink {
  label: string;
  href: string;
}

/** Everything about the site that an admin can change without a deploy. */
export interface SiteSettings {
  title: string;
  tagline: string;
  /** Optional banner shown above every page. Empty means no banner. */
  announcement: string;
  /** Accent color as #rrggbb. The whole interface derives its highlight from it. */
  accent: string;
  links: NavLink[];
  footer: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  title: "Notebook",
  tagline: "Browse by subject or search for a specific lesson.",
  announcement: "",
  accent: "#603090",
  links: [],
  footer: "",
};

export const MAX_LINKS = 8;

const HEX = /^#[0-9a-fA-F]{6}$/;
const HREF = /^(\/(?!\/)|https?:\/\/)/;

function text(path: string, raw: unknown, max: number, required = false): string {
  if (typeof raw !== "string") throw ValidationError.field(path, "Must be text");
  const v = raw.trim();
  if (required && !v) throw ValidationError.field(path, "Required");
  if (v.length > max) throw ValidationError.field(path, `At most ${max} characters`);
  return v;
}

/** Validates settings from untrusted input. */
export function parseSettings(input: Partial<Record<keyof SiteSettings, unknown>>): SiteSettings {
  const accent = text("accent", input.accent ?? DEFAULT_SETTINGS.accent, 7, true);
  if (!HEX.test(accent)) throw ValidationError.field("accent", "Use a colour like #603090");
  const rawLinks = input.links ?? [];
  if (!Array.isArray(rawLinks)) throw ValidationError.field("links", "Must be a list");
  if (rawLinks.length > MAX_LINKS) throw ValidationError.field("links", `At most ${MAX_LINKS} links`);
  const links = rawLinks.map((l, i) => {
    const o = (l ?? {}) as Record<string, unknown>;
    const label = text(`links.${i}.label`, o.label, 40, true);
    const href = text(`links.${i}.href`, o.href, 300, true);
    if (!HREF.test(href)) throw ValidationError.field(`links.${i}.href`, "Start with / or https://");
    return { label, href };
  });
  return {
    title: text("title", input.title ?? DEFAULT_SETTINGS.title, 60, true),
    tagline: text("tagline", input.tagline ?? "", 160),
    announcement: text("announcement", input.announcement ?? "", 200),
    accent: accent.toLowerCase(),
    links,
    footer: text("footer", input.footer ?? "", 200),
  };
}
