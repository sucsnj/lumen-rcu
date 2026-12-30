import { DailyLogForm } from "@/components/diary/DailyLogForm";

export default function DiarioPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Registro diário</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Diário</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Um lugar gentil para anotar sintomas, evacuações e como você se sentiu no dia.
        </p>
      </section>

      <DailyLogForm />
    </div>
  );
}
