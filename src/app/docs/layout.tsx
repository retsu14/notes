import { Suspense, type ReactNode } from "react";
import { getContainer } from "@/composition/container";
import { getCurrentActor } from "@/composition/session";
import { DocsFrame } from "@/modules/docs/presentation/ui/reader/docs-frame";
import { fontClasses } from "@/modules/docs/presentation/ui/fonts";
import "@/modules/docs/presentation/ui/docs.css";

// Sets the theme before first paint so there is no light-to-dark flash. Static text, no user data.
const THEME_SCRIPT = `try{var t=localStorage.getItem("docs-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.docsTheme=t}catch(e){}`;

async function Chrome({ children }: { children: ReactNode }) {
  const actor = await getCurrentActor();
  const { docs } = getContainer();
  const [settings, nav] = await Promise.all([docs.settings.execute(undefined, actor), docs.navigation.execute(undefined, actor)]);
  return (
    <div className={fontClasses} style={{ "--accent": settings.accent } as React.CSSProperties}>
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
    <>
      <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      <Suspense fallback={<p className="muted" style={{ padding: 24 }}>Loading documentation…</p>}>
        <Chrome>{children}</Chrome>
      </Suspense>
    </>
  );
}
