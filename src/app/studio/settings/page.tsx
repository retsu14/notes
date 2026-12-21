import { SettingsForm } from "@/modules/docs/presentation/ui/studio/admin-panels";

export default function SettingsPage() {
  return <SettingsForm />;
}

// Client-rendered behind sign-in: nothing here can be prerendered or validated for instant navigation.
export const instant = false;
