import { HomeSummary } from "@/components/home/HomeSummary";

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Olá, bem-vinda</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Hoje</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Um espaço calmo para acompanhar sua rotina, seus ciclos e o seu bem-estar.
        </p>
      </section>

      <HomeSummary />
    </div>
  );
}
