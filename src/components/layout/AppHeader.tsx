import { Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-soft text-accent shadow-sm ring-1 ring-border/60">
            <Sparkles size={18} aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <p className="text-base font-semibold tracking-tight text-text">Lúmen</p>
            <p className="text-[11px] text-muted">Seu cuidado, no seu ritmo</p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
