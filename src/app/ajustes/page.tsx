import { Palette, Settings2 } from "lucide-react";

export default function AjustesPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Preferências</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Ajustes</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Personalize o app e cuide dos seus dados com tranquilidade.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <Settings2 size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-text">Dados e backup</p>
              <p className="text-sm leading-6 text-muted">
                Aqui você vai encontrar backup/importação e cuidados com seus registros.
              </p>
            </div>
          </div>
        </section>
        <section className="rounded-2xl border border-border bg-surface-muted p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-primary border border-border/60">
              <Palette size={22} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-text">Aparência</p>
              <p className="text-sm leading-6 text-muted">
                O tema claro/escuro já pode ser alternado no topo da tela.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
