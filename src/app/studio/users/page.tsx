import { UsersTable } from "@/modules/docs/presentation/ui/studio/admin-panels";

export default function UsersPage() {
  return <UsersTable />;
}

// Client-rendered behind sign-in: nothing here can be prerendered or validated for instant navigation.
export const instant = false;
