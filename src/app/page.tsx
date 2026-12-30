import Link from "next/link";
import { ArrowRight, NotebookPen, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Olá, bem-vinda</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Hoje</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Um espaço calmo para acompanhar sua rotina, seus ciclos e o seu bem-estar.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <ShieldCheck size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-text">Banco local pronto</p>
              <p className="text-sm leading-6 text-muted">
                Seus registros ficam salvos neste dispositivo, com privacidade por padrão.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface-muted p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border/60 bg-surface text-primary">
                <NotebookPen size={20} aria-hidden="true" />
              </div>
              <h2 className="text-base font-semibold text-text">Diário rápido</h2>
              <p className="text-sm leading-6 text-muted">
                Em breve você poderá registrar sintomas e evacuações do dia em poucos toques.
              </p>
            </div>
            <Link
              href="/diario"
              className="mt-1 inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-primary hover:bg-surface"
            >
              Ver <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
