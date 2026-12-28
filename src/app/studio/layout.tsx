import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StudioShell } from "@/modules/docs/presentation/ui/studio/studio-shell";
import "@/modules/docs/presentation/ui/docs.css";
import "@/modules/docs/presentation/ui/studio/studio.css";

export const metadata: Metadata = { title: "Studio", robots: { index: false, follow: false } };

export default function StudioLayout({ children }: { children: ReactNode }) {
  return <StudioShell>{children}</StudioShell>;
}
