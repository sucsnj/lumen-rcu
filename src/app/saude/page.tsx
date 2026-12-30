import { CalendarHeart, Pill } from "lucide-react";

export default function SaudePage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Acompanhamento</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Saúde</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Acompanhe períodos, medicações, consultas e exames em um só lugar.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <CalendarHeart size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-text">Períodos e consultas</p>
              <p className="text-sm leading-6 text-muted">
                Organize crises/remissão, consultas e exames com clareza.
              </p>
            </div>
          </div>
        </section>
        <section className="rounded-2xl border border-border bg-surface-muted p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-primary border border-border/60">
              <Pill size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-text">Medicações</p>
              <p className="text-sm leading-6 text-muted">
                Acompanhe tratamentos e doses sem depender de memória.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
