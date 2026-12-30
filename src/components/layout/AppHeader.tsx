import { Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-lg items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent-soft text-accent">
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
