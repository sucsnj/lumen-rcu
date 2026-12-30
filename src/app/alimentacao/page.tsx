import { MealLogManager } from "@/components/nutrition/MealLogManager";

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

      <MealLogManager />
    </div>
  );
}
