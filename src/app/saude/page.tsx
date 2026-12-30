import { CalendarHeart } from "lucide-react";

export default function SaudePage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Acompanhamento</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Saúde</h1>
        <p className="text-sm leading-6 text-muted">
          Acompanhe períodos, medicações, consultas e exames em um só lugar.
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <CalendarHeart size={22} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-text">Em breve</p>
            <p className="text-sm leading-6 text-muted">
              Aqui você vai organizar crises/remissão, tratamentos e registros de consultas e exames.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
