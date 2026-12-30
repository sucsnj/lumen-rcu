"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus, Trash2 } from "lucide-react";
import type { BloodLevel, BristolScale, DailyLog, DailyLogInput, Score0to10 } from "@/types/domain";
import {
  deleteDailyLog,
  getDailyLogByDate,
  listDailyLogsByDateRange,
  upsertDailyLog,
} from "@/db/repositories/dailyLogsRepo";
import { formatLongDate, formatShortDate, shiftIsoDate, todayIso } from "@/lib/date";

const BRISTOL_LABELS: Record<BristolScale, string> = {
  1: "Bolinhas duras e separadas",
  2: "Bolinhas em formato de salsicha",
  3: "Salsicha com rachaduras",
  4: "Salsicha lisa e macia",
  5: "Massa mole com bordas definidas",
  6: "Massa fofa com bordas irregulares",
  7: "Totalmente líquida",
};

const BLOOD_LABELS: Record<BloodLevel, string> = {
  0: "Nenhum",
  1: "Traços",
  2: "Pouco",
  3: "Muito",
};

const SCORE_FIELDS: { key: "abdominalPain" | "fatigue" | "stress"; label: string }[] = [
  { key: "abdominalPain", label: "Dor abdominal" },
  { key: "fatigue", label: "Fadiga" },
  { key: "stress", label: "Estresse" },
];

function emptyForm(date: string): DailyLogInput {
  return {
    date,
    bristolScale: null,
    bowelMovements: 0,
    urgency: false,
    blood: 0,
    mucus: false,
    abdominalPain: 0,
    fatigue: 0,
    stress: 0,
    menstruating: false,
    notes: "",
  };
}

function fromLog(log: DailyLog): DailyLogInput {
  return {
    date: log.date,
    bristolScale: log.bristolScale,
    bowelMovements: log.bowelMovements,
    urgency: log.urgency,
    blood: log.blood,
    mucus: log.mucus,
    abdominalPain: log.abdominalPain,
    fatigue: log.fatigue,
    stress: log.stress,
    menstruating: log.menstruating,
    notes: log.notes,
  };
}

function ToggleRow({
  label,
  description,
  value,
  onChange,
}: {
  label: string;
  description?: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface-muted/60 px-4 py-3">
      <div>
        <p className="text-sm font-medium text-text">{label}</p>
        {description && <p className="text-xs text-muted">{description}</p>}
      </div>
      <div className="flex rounded-full border border-border bg-surface p-0.5" role="group" aria-label={label}>
        <button
          type="button"
          onClick={() => onChange(false)}
          aria-pressed={!value}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            !value ? "bg-primary text-primary-foreground" : "text-muted hover:text-text"
          }`}
        >
          Não
        </button>
        <button
          type="button"
          onClick={() => onChange(true)}
          aria-pressed={value}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            value ? "bg-accent text-primary-foreground" : "text-muted hover:text-text"
          }`}
        >
          Sim
        </button>
      </div>
    </div>
  );
}

export function DailyLogForm() {
  const today = useMemo(() => todayIso(), []);
  const [date, setDate] = useState(today);
  const [form, setForm] = useState<DailyLogInput>(() => emptyForm(today));
  const [savedId, setSavedId] = useState<number | undefined>(undefined);
  const [history, setHistory] = useState<DailyLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<"saved" | "deleted" | "error" | null>(null);

  const loadHistory = useCallback(async (endDate: string) => {
    const start = shiftIsoDate(endDate, -6);
    const rows = await listDailyLogsByDateRange(start, endDate);
    setHistory([...rows].reverse());
  }, []);

  const loadDate = useCallback(
    async (targetDate: string) => {
      setLoading(true);
      setFeedback(null);
      setDate(targetDate);
      const existing = await getDailyLogByDate(targetDate);
      if (existing) {
        setForm(fromLog(existing));
        setSavedId(existing.id);
      } else {
        setForm(emptyForm(targetDate));
        setSavedId(undefined);
      }
      await loadHistory(today);
      setLoading(false);
    },
    [loadHistory, today],
  );

  useEffect(() => {
    let active = true;
    void (async () => {
      const [existing, rows] = await Promise.all([
        getDailyLogByDate(today),
        listDailyLogsByDateRange(shiftIsoDate(today, -6), today),
      ]);
      if (!active) return;
      if (existing) {
        setForm(fromLog(existing));
        setSavedId(existing.id);
      }
      setHistory([...rows].reverse());
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [today]);

  function patch<K extends keyof DailyLogInput>(key: K, value: DailyLogInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFeedback(null);
  }

  async function handleSave() {
    setSaving(true);
    setFeedback(null);
    try {
      const saved = await upsertDailyLog(form);
      setSavedId(saved.id);
      setFeedback("saved");
      await loadHistory(today);
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (savedId === undefined) return;
    setSaving(true);
    setFeedback(null);
    try {
      await deleteDailyLog(savedId);
      setSavedId(undefined);
      setForm(emptyForm(date));
      setFeedback("deleted");
      await loadHistory(today);
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  const canGoForward = date < today;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => void loadDate(shiftIsoDate(date, -1))}
              aria-label="Dia anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-text transition-colors hover:bg-accent-soft"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <div className="text-center">
              <p className="text-xs font-medium text-primary uppercase">Registro do dia</p>
              <p className="text-base font-semibold capitalize text-text">{formatLongDate(date)}</p>
            </div>
            <button
              type="button"
              onClick={() => void loadDate(shiftIsoDate(date, 1))}
              disabled={!canGoForward}
              aria-label="Próximo dia"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-text transition-colors hover:bg-accent-soft disabled:opacity-40 disabled:hover:bg-surface-muted"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          {loading && <p className="mt-3 text-center text-xs text-muted">Carregando registro local…</p>}
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-text">Evacuações</h2>
              <p className="text-xs text-muted">Quantas vezes hoje?</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => patch("bowelMovements", Math.max(0, form.bowelMovements - 1))}
                aria-label="Diminuir evacuações"
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-surface-muted text-text transition-colors hover:bg-accent-soft"
              >
                <Minus size={18} aria-hidden="true" />
              </button>
              <span className="w-8 text-center text-2xl font-semibold tabular-nums text-text">
                {form.bowelMovements}
              </span>
              <button
                type="button"
                onClick={() => patch("bowelMovements", form.bowelMovements + 1)}
                aria-label="Aumentar evacuações"
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-surface-muted text-text transition-colors hover:bg-accent-soft"
              >
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-text">Escala de Bristol</h2>
          <p className="mt-1 text-xs text-muted">Escolha o tipo predominante</p>
          <div className="mt-3 grid grid-cols-7 gap-1.5">
            {([1, 2, 3, 4, 5, 6, 7] as BristolScale[]).map((value) => {
              const selected = form.bristolScale === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => patch("bristolScale", selected ? null : value)}
                  aria-pressed={selected}
                  className={`flex h-11 items-center justify-center rounded-xl border text-sm font-semibold transition-colors ${
                    selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface-muted text-muted hover:text-text"
                  }`}
                >
                  {value}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted">
            {form.bristolScale !== null
              ? `${form.bristolScale} — ${BRISTOL_LABELS[form.bristolScale]}`
              : "1 = bolinhas duras · 7 = totalmente líquida"}
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-text">Sinais de alerta</h2>
          <ToggleRow label="Urgência" value={form.urgency} onChange={(v) => patch("urgency", v)} />
          <ToggleRow label="Muco" value={form.mucus} onChange={(v) => patch("mucus", v)} />
          <div className="space-y-2 rounded-2xl border border-border bg-surface-muted/60 px-4 py-3">
            <p className="text-sm font-medium text-text">Sangue</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {([0, 1, 2, 3] as BloodLevel[]).map((level) => {
                const selected = form.blood === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => patch("blood", level)}
                    aria-pressed={selected}
                    className={`rounded-xl border px-2 py-2 text-xs font-medium transition-colors ${
                      selected
                        ? "border-accent bg-accent-soft text-text"
                        : "border-border bg-surface text-muted hover:text-text"
                    }`}
                  >
                    <span className="block font-semibold">{level}</span>
                    {BLOOD_LABELS[level]}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-text">Bem-estar</h2>
          {SCORE_FIELDS.map(({ key, label }) => (
            <div key={key} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor={`score-${key}`} className="text-text">
                  {label}
                </label>
                <span className="font-semibold tabular-nums text-primary">{form[key]}/10</span>
              </div>
              <input
                id={`score-${key}`}
                type="range"
                min={0}
                max={10}
                step={1}
                value={form[key]}
                onChange={(e) => patch(key, Number(e.target.value) as Score0to10)}
                className="w-full accent-[var(--primary)]"
              />
            </div>
          ))}
        </section>

        <section className="space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <ToggleRow
            label="Menstruada hoje"
            value={form.menstruating}
            onChange={(v) => patch("menstruating", v)}
          />
          <div className="space-y-2">
            <label htmlFor="daily-notes" className="text-sm font-medium text-text">
              Observações
            </label>
            <textarea
              id="daily-notes"
              rows={3}
              value={form.notes}
              onChange={(e) => patch("notes", e.target.value)}
              placeholder="Algo que queira lembrar sobre este dia…"
              className="w-full rounded-2xl border border-border bg-surface-muted/60 px-4 py-3 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={saving || loading}
            className="flex-1 rounded-2xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Salvando…" : "Salvar registro"}
          </button>
          {savedId !== undefined && (
            <button
              type="button"
              onClick={() => void handleDelete()}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-3.5 text-sm font-medium text-accent transition-colors hover:bg-accent-soft disabled:opacity-50"
            >
              <Trash2 size={16} aria-hidden="true" />
              Excluir
            </button>
          )}
        </div>
        {feedback === "saved" && (
          <p role="status" className="text-center text-sm font-medium text-primary">
            Salvo localmente ✓
          </p>
        )}
        {feedback === "deleted" && (
          <p role="status" className="text-center text-sm font-medium text-muted">
            Registro excluído.
          </p>
        )}
        {feedback === "error" && (
          <p role="alert" className="text-center text-sm font-medium text-accent">
            Não foi possível salvar. Tente novamente.
          </p>
        )}
      </div>

      <section className="space-y-3">
        <div className="px-1">
          <h2 className="text-base font-semibold text-text">Histórico recente</h2>
          <p className="text-xs text-muted">Últimos 7 dias • toque em um dia para editar</p>
        </div>
        {history.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface-muted p-5 text-sm text-muted">
            Ainda não há registros neste período. Comece pelo dia de hoje.
          </div>
        ) : (
          <ul className="space-y-2">
            {history.map((log) => {
              const selected = log.date === date;
              return (
                <li key={log.date}>
                  <button
                    type="button"
                    onClick={() => void loadDate(log.date)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                      selected
                        ? "border-primary bg-accent-soft"
                        : "border-border bg-surface hover:bg-surface-muted"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold capitalize text-text">
                        {formatLongDate(log.date)}
                      </p>
                      <p className="text-xs text-muted">
                        {log.bowelMovements} evacuação(ões)
                        {log.bristolScale !== null ? ` · Bristol ${log.bristolScale}` : ""}
                        {log.urgency ? " · urgência" : ""}
                        {log.blood > 0 ? ` · sangue (${BLOOD_LABELS[log.blood]})` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-muted border border-border/60">
                      {formatShortDate(log.date)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
