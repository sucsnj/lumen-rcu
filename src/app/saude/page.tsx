import { CalendarClock } from "lucide-react";
import { MedicationsSection } from "@/components/health/MedicationsSection";
import { PeriodsSection } from "@/components/health/PeriodsSection";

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

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <PeriodsSection />
        <MedicationsSection />
      </div>

      <section className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted p-4 text-sm text-muted">
        <CalendarClock size={18} aria-hidden="true" className="shrink-0 text-primary" />
        <p>Consultas &amp; Exames entram na próxima atualização.</p>
      </section>
    </div>
  );
}
