import { Apple, UtensilsCrossed } from "lucide-react";

export default function AlimentacaoPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Rotina alimentar</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Alimentação</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Registre refeições com leveza e observe padrões que fazem bem para você.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <UtensilsCrossed size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-text">Refeições</p>
              <p className="text-sm leading-6 text-muted">
                Aqui você vai anotar refeições e horários do seu dia.
              </p>
            </div>
          </div>
        </section>
        <section className="rounded-2xl border border-border bg-surface-muted p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-primary border border-border/60">
              <Apple size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-text">Gatilhos e notas</p>
              <p className="text-sm leading-6 text-muted">
                Marque possíveis gatilhos para cruzar com seus sintomas mais tarde.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
