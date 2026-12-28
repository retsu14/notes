import { NotesPanel } from "@/modules/notes/presentation/ui/notes-panel";
import { AuthGate } from "@/shared/ui/auth-panel";

export const metadata = { robots: { index: false, follow: false } };

// Tracer-bullet page: proves auth -> API -> use cases -> Postgres -> TanStack Query -> Zustand end to end.
export default function NotesTracer() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-16">
      <h1 className="text-2xl font-semibold">Notes</h1>
      <AuthGate>
        <NotesPanel />
      </AuthGate>
    </main>
  );
}
