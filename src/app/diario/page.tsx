import { BookHeart } from "lucide-react";

export default function DiarioPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Registro diário</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Diário</h1>
        <p className="text-sm leading-6 text-muted">
          Um lugar gentil para anotar sintomas, evacuações e como você se sentiu no dia.
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <BookHeart size={22} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-text">Em breve</p>
            <p className="text-sm leading-6 text-muted">
              Aqui você vai registrar Bristol, urgência, dor, fadiga e outros sinais com rapidez.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
