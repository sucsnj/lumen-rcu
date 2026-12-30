"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookHeart, CalendarHeart, House, Settings2, UtensilsCrossed } from "lucide-react";

const items = [
  { href: "/", label: "Hoje", icon: House },
  { href: "/diario", label: "Diário", icon: BookHeart },
  { href: "/alimentacao", label: "Alimentação", icon: UtensilsCrossed },
  { href: "/saude", label: "Saúde", icon: CalendarHeart },
  { href: "/ajustes", label: "Ajustes", icon: Settings2 },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/80 bg-surface/95 backdrop-blur md:sticky md:top-0 md:z-30 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-r md:border-t-0 md:bg-bg/95"
    >
      <div className="hidden px-6 pb-4 pt-6 md:block">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">Lúmen</p>
        <p className="mt-1 text-sm text-muted">Navegação</p>
      </div>
      <div className="mx-auto grid h-[76px] w-full max-w-md grid-cols-5 px-2 pb-[env(safe-area-inset-bottom)] md:mx-0 md:flex md:h-auto md:max-w-none md:flex-1 md:flex-col md:gap-1 md:px-3 md:pb-6">
        {items.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-medium transition-colors md:flex-row md:justify-start md:gap-3 md:px-3 md:py-3 md:text-sm ${
                active
                  ? "text-primary md:bg-accent-soft"
                  : "text-muted hover:text-text md:hover:bg-surface-muted"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                  active ? "bg-accent-soft text-primary md:bg-transparent" : "text-current"
                }`}
              >
                <Icon size={20} aria-hidden="true" strokeWidth={active ? 2.2 : 1.8} />
              </span>
              <span className="leading-none md:leading-5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
