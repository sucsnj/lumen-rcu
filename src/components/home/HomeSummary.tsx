"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, NotebookPen, ShieldCheck } from "lucide-react";
import type { BloodLevel, BristolScale, DailyLog, DiseasePeriod } from "@/types/domain";
import { getDailyLogByDate, listDailyLogsByDateRange } from "@/db/repositories/dailyLogsRepo";
import { getCurrentDiseasePeriod } from "@/db/repositories/periodsRepo";
import { formatShortDate, shiftIsoDate, todayIso } from "@/lib/date";
import { StatusBadge } from "@/components/health/statusBadge";

const BLOOD_LABELS: Record<BloodLevel, string> = {
  0: "Nenhum",
  1: "Traços",
  2: "Pouco",
  3: "Muito",
};

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-surface-muted/70 px-3 py-2">
      <p className="text-[11px] text-muted">{label}</p>
      <p className="text-sm font-semibold text-text">{value}</p>
    </div>
  );
}

export function HomeSummary() {
  const [todayLog, setTodayLog] = useState<DailyLog | null>(null);
  const [recent, setRecent] = useState<DailyLog[]>([]);
  const [currentPeriod, setCurrentPeriod] = useState<DiseasePeriod | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const today = todayIso();
    const start = shiftIsoDate(today, -6);
    void Promise.all([
      getDailyLogByDate(today),
      listDailyLogsByDateRange(start, today),
      getCurrentDiseasePeriod(),
    ]).then(([log, rows, period]) => {
      if (!active) return;
      setTodayLog(log);
      setRecent([...rows].reverse());
      setCurrentPeriod(period);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-4">
      {!loading && currentPeriod && (
        <div className="flex items-center gap-2 px-1">
          <span className="text-xs text-muted">Status atual:</span>
          <StatusBadge status={currentPeriod.status} />
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        {loading ? (
          <p className="text-sm text-muted">Carregando seu dia…</p>
        ) : todayLog ? (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <CheckCircle2 size={22} aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-text">Registro de hoje salvo</p>
                <p className="text-xs text-muted">Seus sinais estão anotados com segurança.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <SummaryStat label="Evacuações" value={String(todayLog.bowelMovements)} />
              <SummaryStat
                label="Bristol"
                value={todayLog.bristolScale !== null ? (todayLog.bristolScale as BristolScale).toString() : "—"}
              />
              <SummaryStat label="Dor" value={`${todayLog.abdominalPain}/10`} />
              <SummaryStat label="Sangue" value={BLOOD_LABELS[todayLog.blood]} />
            </div>
            {(todayLog.urgency || todayLog.mucus || todayLog.menstruating) && (
              <div className="flex flex-wrap gap-2">
                {todayLog.urgency && (
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                    Urgência
                  </span>
                )}
                {todayLog.mucus && (
                  <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-muted">
                    Muco
                  </span>
                )}
                {todayLog.menstruating && (
                  <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-muted">
                    Menstruada
                  </span>
                )}
              </div>
            )}
            <Link
              href="/diario"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              Editar registro de hoje <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <NotebookPen size={22} aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-text">Como você está hoje?</p>
                <p className="text-sm leading-6 text-muted">
                  Leva poucos segundos anotar seus sinais e manter seu histórico em dia.
                </p>
              </div>
            </div>
            <Link
              href="/diario"
              className="inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Registrar hoje <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-border bg-surface-muted p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border/60 bg-surface text-primary">
            <ShieldCheck size={22} aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-text">
              {recent.length} {recent.length === 1 ? "dia registrado" : "dias registrados"} nos últimos 7 dias
            </p>
            <p className="text-xs text-muted">Tudo salvo localmente, com privacidade por padrão.</p>
          </div>
        </div>
        {recent.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {recent.map((log) => (
              <li key={log.date}>
                <Link
                  href="/diario"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-text transition-colors hover:bg-accent-soft"
                >
                  <span className="font-medium">{formatShortDate(log.date)}</span>
                  <span className="text-muted">
                    {log.bowelMovements}x{log.bristolScale !== null ? ` · B${log.bristolScale}` : ""}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <Link
          href="/diario"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Abrir diário <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
      </div>
    </div>
  );
}
