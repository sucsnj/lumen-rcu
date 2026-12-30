import { ShieldCheck } from "lucide-react";
import { SettingsPanel } from "@/components/settings/SettingsPanel";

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

      <section className="flex items-start gap-3 rounded-2xl border border-border bg-accent-soft/50 p-4 text-sm leading-6 text-text">
        <ShieldCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
        <p>
          Seus dados ficam <strong>100% no aparelho</strong>, sem envio para servidores. Por isso, faça um
          backup antes de trocar de celular ou limpar o navegador.
        </p>
      </section>

      <SettingsPanel />
    </div>
  );
}
