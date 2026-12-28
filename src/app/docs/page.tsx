import { getContainer } from "@/composition/container";
import { getCurrentActor } from "@/composition/session";
import { Discovery } from "@/modules/docs/presentation/ui/reader/subject";
import { SubjectPreview } from "@/modules/docs/presentation/ui/reader/lesson-index";
import { LibrarySkeleton } from "@/modules/docs/presentation/ui/reader/skeletons";
import styles from "@/modules/docs/presentation/ui/reader/library.module.css";
import { Suspense } from "react";

export const metadata = {
  title: "Lessons and notes",
  description: "Try a short warm-up, then pick a subject and explore the class notebook.",
};

async function Notebook() {
  const actor = await getCurrentActor();
  const { docs } = getContainer();
  const settings = await docs.settings.execute(undefined, actor);
  return (
    <div className={styles.library}>
      <Discovery introduction={settings.tagline} />
      <SubjectPreview owner={actor?.role === "admin"} />
    </div>
  );
}

export default function DocsHome() {
  return (
    <Suspense fallback={<LibrarySkeleton />}>
      <Notebook />
    </Suspense>
  );
}
