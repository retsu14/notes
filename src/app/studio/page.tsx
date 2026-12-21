import { PageManager } from "@/modules/docs/presentation/ui/studio/page-manager";

export default function StudioHome() {
  return <PageManager />;
}

// Client-rendered behind sign-in: nothing here can be prerendered or validated for instant navigation.
export const instant = false;
