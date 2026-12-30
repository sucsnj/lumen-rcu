import { AppHeader } from "./AppHeader";
import { BottomNav } from "./BottomNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-text">
      <AppHeader />
      <main className="mx-auto w-full max-w-lg px-5 pb-28 pt-6">{children}</main>
      <BottomNav />
    </div>
  );
}
