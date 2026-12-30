"use client";

import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import type { AppointmentExam, DailyLog, DiseasePeriod, Medication } from "@/types/domain";
import { listDailyLogsByDateRange } from "@/db/repositories/dailyLogsRepo";
import { listDiseasePeriods, getCurrentDiseasePeriod } from "@/db/repositories/periodsRepo";
import { listMedications } from "@/db/repositories/medicationsRepo";
import { listAppointmentsExams } from "@/db/repositories/appointmentsRepo";
import { listMealLogsByDateRange } from "@/db/repositories/mealLogsRepo";
import { formatShortDate, shiftIsoDate, todayIso } from "@/lib/date";
import { StatusBadge } from "@/components/health/statusBadge";

type WindowDays = 30 | 90;

interface ReportData {
  currentPeriod: DiseasePeriod | null;
  periods: DiseasePeriod[];
  activeMedications: Medication[];
  dailyLogs: DailyLog[];
  appointments: AppointmentExam[];
  topTags: { tag: string; count: number }[];
}

function avg(values: number[]): string {
  if (values.length === 0) return "—";
  return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1).replace(".", ",");
}

function overlapsRange(start: string, end: string | null, rangeStart: string, rangeEnd: string): boolean {
  if (start > rangeEnd) return false;
  if (end !== null && end < rangeStart) return false;
  return true;
}

async function buildReport(windowDays: WindowDays): Promise<ReportData> {
  const today = todayIso();
  const start = shiftIsoDate(today, -(windowDays - 1));
  const [currentPeriod, allPeriods, allMeds, dailyLogs, allAppointments, meals] = await Promise.all([
    getCurrentDiseasePeriod(),
    listDiseasePeriods(),
    listMedications(),
    listDailyLogsByDateRange(start, today),
    listAppointmentsExams(),
    listMealLogsByDateRange(start, today),
  ]);

  const tagCounts = new Map<string, number>();
  for (const meal of meals) {
    for (const tag of meal.triggerTags) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  const topTags = [...tagCounts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    currentPeriod,
    periods: allPeriods.filter((p) => overlapsRange(p.startDate, p.endDate, start, today)),
    activeMedications: allMeds.filter((m) => m.active),
    dailyLogs,
    appointments: allAppointments.filter((a) => a.date >= start && a.date <= today),
    topTags,
  };
}

export function MedicalReport() {
  const [days, setDays] = useState<WindowDays>(30);
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    void buildReport(days)
      .then((result) => {
        if (!active) return;
        setData(result);
        setError(false);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError(true);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [days]);

  const today = todayIso();
  const rangeStart = shiftIsoDate(today, -(days - 1));

  const bloodDays = data ? data.dailyLogs.filter((l) => l.blood > 0).length : 0;
  const urgencyDays = data ? data.dailyLogs.filter((l) => l.urgency).length : 0;
  const menstruatingDays = data ? data.dailyLogs.filter((l) => l.menstruating).length : 0;
  const avgBowel = data ? avg(data.dailyLogs.map((l) => l.bowelMovements)) : "—";
  const avgPain = data ? avg(data.dailyLogs.map((l) => l.abdominalPain)) : "—";

  return (
    <div className="space-y-6">
      <section className="space-y-2 px-1">
        <p className="text-sm font-medium text-primary">Modo consulta</p>
        <h1 className="text-3xl font-semibold tracking-tight text-text">Relatório para consulta</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Resumo consolidado dos seus registros locais, pronto para compartilhar com seu médico.
        </p>
      </section>

      <div className="print-hidden flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm">
        <div className="flex gap-2" role="group" aria-label="Período do relatório">
          {([30, 90] as WindowDays[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                if (value !== days) {
                  setLoading(true);
                  setDays(value);
                }
              }}
              aria-pressed={days === value}
              className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                days === value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface-muted text-muted hover:text-text"
              }`}
            >
              Últimos {value} dias
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Printer size={16} aria-hidden="true" />
          Imprimir / Salvar PDF
        </button>
      </div>

      {loading ? (
        <p className="print-card rounded-2xl border border-border bg-surface p-5 text-sm text-muted">
          Preparando relatório…
        </p>
      ) : error ? (
        <p className="print-card rounded-2xl border border-border bg-surface p-5 text-sm text-accent">
          Não foi possível carregar os dados locais.
        </p>
      ) : data ? (
        <div className="space-y-4">
          <section className="print-card space-y-2 rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-text">Lúmen — Relatório de acompanhamento</h2>
              <span className="text-xs text-muted">
                {formatShortDate(rangeStart)} a {formatShortDate(today)} ({days} dias)
              </span>
            </div>
            <p className="text-xs text-muted">
              Gerado localmente a partir dos registros deste aparelho. Uso informativo para a consulta.
            </p>
          </section>

          <section className="print-card space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-base font-semibold text-text">Status atual</h2>
              {data.currentPeriod ? (
                <StatusBadge status={data.currentPeriod.status} />
              ) : (
                <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-muted">
                  Sem período ativo
                </span>
              )}
            </div>
            {data.periods.length === 0 ? (
              <p className="text-xs text-muted">Nenhum período registrado neste intervalo.</p>
            ) : (
              <ul className="space-y-1.5 text-sm text-text">
                {data.periods.map((period) => (
                  <li key={period.id} className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={period.status} />
                    <span className="text-xs text-muted">
                      {formatShortDate(period.startDate)} →{" "}
                      {period.endDate ? formatShortDate(period.endDate) : "atual"}
                    </span>
                    {period.notes && <span className="text-xs text-muted">· {period.notes}</span>}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="print-card space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <h2 className="text-base font-semibold text-text">Medicações ativas</h2>
            {data.activeMedications.length === 0 ? (
              <p className="text-xs text-muted">Nenhuma medicação ativa registrada.</p>
            ) : (
              <ul className="space-y-1.5 text-sm text-text">
                {data.activeMedications.map((med) => (
                  <li key={med.id}>
                    <span className="font-medium">{med.name}</span>
                    {(med.dosage || med.frequency) && (
                      <span className="text-muted">
                        {" "}
                        — {[med.dosage, med.frequency].filter(Boolean).join(" · ")}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="print-card space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <h2 className="text-base font-semibold text-text">Resumo do diário no período</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: "Dias registrados", value: String(data.dailyLogs.length) },
                { label: "Média evacuações/dia", value: avgBowel },
                { label: "Dias com sangue", value: String(bloodDays) },
                { label: "Dias com urgência", value: String(urgencyDays) },
                { label: "Média dor abdominal", value: `${avgPain}/10` },
                { label: "Dias menstruada", value: String(menstruatingDays) },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border/70 bg-surface-muted/70 px-3 py-2"
                >
                  <p className="text-[11px] text-muted">{stat.label}</p>
                  <p className="text-sm font-semibold text-text">{stat.value}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="print-card space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <h2 className="text-base font-semibold text-text">Últimas consultas e exames</h2>
            {data.appointments.length === 0 ? (
              <p className="text-xs text-muted">Nenhuma consulta ou exame neste intervalo.</p>
            ) : (
              <ul className="space-y-2 text-sm text-text">
                {data.appointments.slice(0, 6).map((item) => (
                  <li key={item.id} className="rounded-xl border border-border/70 px-3 py-2">
                    <p className="font-medium">
                      {formatShortDate(item.date)} · {item.type === "consulta" ? "Consulta" : "Exame"} —{" "}
                      {item.title}
                    </p>
                    {item.summary && <p className="text-xs text-muted">{item.summary}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="print-card space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <h2 className="text-base font-semibold text-text">Gatilhos alimentares mais frequentes</h2>
            {data.topTags.length === 0 ? (
              <p className="text-xs text-muted">Nenhuma tag de suspeita registrada neste intervalo.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {data.topTags.map(({ tag, count }) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-text"
                  >
                    {tag} ({count})
                  </span>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : null}
    </div>
  );
}
