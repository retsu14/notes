import { PageEditor } from "@/modules/docs/presentation/ui/studio/page-editor";

export default async function EditPage({ params }: PageProps<"/studio/pages/[id]">) {
  const { id } = await params;
  return <PageEditor id={id} />;
}

// Client-rendered behind sign-in: nothing here can be prerendered or validated for instant navigation.
export const instant = false;
