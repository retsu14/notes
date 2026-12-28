import { revalidatePath } from "next/cache";
import { getCurrentActor } from "@/composition/session";
import { getContainer } from "@/composition/container";
import { PageManager } from "@/modules/docs/presentation/ui/studio/page-manager";

async function importCourse(slug: string) {
  "use server";
  const actor = await getCurrentActor();
  if (!actor || actor.role !== "admin") throw new Error("Owner access required");
  const id = await getContainer().importCourse.execute({ slug }, actor);
  revalidatePath("/docs", "layout");
  revalidatePath("/lessons");
  return id;
}

export default function StudioHome() {
  return <PageManager importAction={importCourse} />;
}

// Client-rendered behind sign-in: nothing here can be prerendered or validated for instant navigation.
export const instant = false;
