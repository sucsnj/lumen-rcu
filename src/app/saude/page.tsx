import Link from "next/link";
import { FileText } from "lucide-react";
import { AppointmentsSection } from "@/components/health/AppointmentsSection";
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

      <AppointmentsSection />

      <Link
        href="/relatorio"
        className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <FileText size={18} aria-hidden="true" />
        Gerar relatório para consulta
      </Link>
    </div>
  );
}
