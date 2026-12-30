import { Settings2 } from "lucide-react";

export default function AjustesPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Preferências</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Ajustes</h1>
        <p className="text-sm leading-6 text-muted">
          Personalize o app e cuide dos seus dados com tranquilidade.
        </p>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
            <Settings2 size={22} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-text">Em breve</p>
            <p className="text-sm leading-6 text-muted">
              Aqui você vai encontrar backup/importação, preferências de tema e outras configurações.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
