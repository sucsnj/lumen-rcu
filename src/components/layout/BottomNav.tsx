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
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/80 bg-surface/95 backdrop-blur"
    >
      <div className="mx-auto grid h-[76px] w-full max-w-md grid-cols-5 px-2 pb-[env(safe-area-inset-bottom)]">
        {items.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-medium transition-colors ${
                active ? "text-primary" : "text-muted hover:text-text"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-2xl transition-colors ${
                  active ? "bg-accent-soft text-primary" : "text-current"
                }`}
              >
                <Icon size={20} aria-hidden="true" strokeWidth={active ? 2.2 : 1.8} />
              </span>
              <span className="leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
