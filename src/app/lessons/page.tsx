import { cache, Suspense } from "react";
import { getCurrentActor } from "@/composition/session";
import { LessonIndex } from "@/modules/docs/presentation/ui/reader/lesson-index";
import { LibrarySkeleton } from "@/modules/docs/presentation/ui/reader/skeletons";
import styles from "@/modules/docs/presentation/ui/reader/library.module.css";
import { JsonLd, library, metadataFor } from "../_seo";
import { getContainer } from "@/composition/container";
import { collectPages, selectPages } from "@/modules/docs/presentation/ui/reader/notebook-index";

const catalogInfo = cache(async (query: PageProps<"/lessons">["searchParams"]) => {
  const { page, subject, order } = await query;
  if (!page && !subject && !order) return library;
  const { tree } = await getContainer().docs.navigation.execute(undefined, null);
  const { group, page: number } = selectPages(collectPages(tree), typeof subject === "string" ? subject : "", order === "latest", Number(page));
  const params = new URLSearchParams();
  if (group) params.set("subject", group.key);
  if (order === "latest") params.set("order", "latest");
  if (number > 1) params.set("page", String(number));
  return {
    ...library, path: library.path + (params.size ? "?" + params : ""),
    title: (group?.title ?? library.title) + (order === "latest" ? " — Latest" : "") + (number > 1 ? " — Page " + number : ""),
  };
});

export async function generateMetadata({ searchParams }: PageProps<"/lessons">) {
  const item = await catalogInfo(searchParams);
  const metadata = metadataFor(item);
  if (item.path.includes("order=") || item.path.includes("subject=")) metadata.robots = { index: false, follow: true };
  return metadata;
}

async function Catalog({ searchParams }: PageProps<"/lessons">) {
  const actor = await getCurrentActor();
  return <div className={styles.library}><JsonLd item={await catalogInfo(searchParams)} /><LessonIndex owner={actor?.role === "admin"} /></div>;
}

export default function LessonsPage(props: PageProps<"/lessons">) {
  return <Suspense fallback={<LibrarySkeleton catalog />}><Catalog {...props} /></Suspense>;
}
