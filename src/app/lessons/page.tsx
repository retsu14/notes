import { Suspense } from "react";
import { getCurrentActor } from "@/composition/session";
import { LessonIndex } from "@/modules/docs/presentation/ui/reader/lesson-index";
import { LibrarySkeleton } from "@/modules/docs/presentation/ui/reader/skeletons";
import styles from "@/modules/docs/presentation/ui/reader/library.module.css";

export const metadata = {
  title: "Explore lessons",
  description: "Browse the class notebook by subject, unit or most recent update.",
};

async function Catalog() {
  const actor = await getCurrentActor();
  return <div className={styles.library}><LessonIndex owner={actor?.role === "admin"} /></div>;
}

export default function LessonsPage() {
  return <Suspense fallback={<LibrarySkeleton catalog />}><Catalog /></Suspense>;
}
