import { Suspense, type ReactNode } from "react";
import { getContainer } from "@/composition/container";
import { getCurrentActor } from "@/composition/session";
import { DocsFrame } from "@/modules/docs/presentation/ui/reader/docs-frame";
import { FrameSkeleton } from "@/modules/docs/presentation/ui/reader/skeletons";
import { fontClasses } from "@/modules/docs/presentation/ui/fonts";
import "@/modules/docs/presentation/ui/docs.css";
import "@/modules/docs/presentation/ui/reader/reader.css";

async function Chrome({ children }: { children: ReactNode }) {
  const actor = await getCurrentActor();
  const { docs } = getContainer();
  const [settings, nav] = await Promise.all([docs.settings.execute(undefined, actor), docs.navigation.execute(undefined, actor)]);
  const [r, g, b] = settings.accent.slice(1).match(/../g)!.map(hex => {
    const c = parseInt(hex, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const contrast = 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000" : "#fff";
  return (
    <div className={fontClasses} style={{ "--accent": settings.accent, "--on-accent": contrast } as React.CSSProperties}>
      <DocsFrame
        title={settings.title}
        links={settings.links}
        announcement={settings.announcement}
        footer={settings.footer}
        tree={nav.tree}
        role={actor ? (actor.role ?? "student") : null}
      >
        {children}
      </DocsFrame>
    </div>
  );
}

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <Suspense fallback={<FrameSkeleton />}>
      <Chrome>{children}</Chrome>
    </Suspense>
  );
}
