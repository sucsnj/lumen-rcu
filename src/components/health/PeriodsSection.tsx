"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import type { DiseasePeriod, DiseasePeriodInput, PeriodStatus } from "@/types/domain";
import {
  createDiseasePeriod,
  deleteDiseasePeriod,
  getCurrentDiseasePeriod,
  listDiseasePeriods,
  updateDiseasePeriod,
} from "@/db/repositories/periodsRepo";
import { formatShortDate, todayIso } from "@/lib/date";
import { StatusBadge, statusLabel } from "./statusBadge";

const STATUSES: { value: PeriodStatus; label: string }[] = [
  { value: "remissao", label: "Remissão" },
  { value: "crise", label: "Crise" },
  { value: "observacao", label: "Observação" },
];

function emptyForm(): DiseasePeriodInput {
  return {
    status: "remissao",
    startDate: todayIso(),
    endDate: null,
    notes: "",
  };
}

function toInput(period: DiseasePeriod): DiseasePeriodInput {
  return {
    status: period.status,
    startDate: period.startDate,
    endDate: period.endDate,
    notes: period.notes,
  };
}

export function PeriodsSection() {
  const [current, setCurrent] = useState<DiseasePeriod | null>(null);
  const [periods, setPeriods] = useState<DiseasePeriod[]>([]);
  const [form, setForm] = useState<DiseasePeriodInput>(emptyForm);
  const [editingId, setEditingId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<"saved" | "deleted" | "error" | null>(null);

  const reload = useCallback(async () => {
    const [currentPeriod, all] = await Promise.all([
      getCurrentDiseasePeriod(),
      listDiseasePeriods(),
    ]);
    setCurrent(currentPeriod);
    setPeriods(all);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      const [currentPeriod, all] = await Promise.all([
        getCurrentDiseasePeriod(),
        listDiseasePeriods(),
      ]);
      if (!active) return;
      setCurrent(currentPeriod);
      setPeriods(all);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  function startEdit(period: DiseasePeriod) {
    setEditingId(period.id);
    setForm(toInput(period));
    setFeedback(null);
  }

  function resetForm() {
    setEditingId(undefined);
    setForm(emptyForm());
    setFeedback(null);
  }

  async function handleSave() {
    if (!form.startDate) return;
    setSaving(true);
    setFeedback(null);
    try {
      if (editingId !== undefined) {
        await updateDiseasePeriod(editingId, form);
      } else {
        await createDiseasePeriod(form);
      }
      resetForm();
      await reload();
      setFeedback("saved");
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  async function handleCloseCurrent() {
    if (!current?.id) return;
    setSaving(true);
    setFeedback(null);
    try {
      await updateDiseasePeriod(current.id, {
        ...toInput(current),
        endDate: todayIso(),
      });
      await reload();
      setFeedback("saved");
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    setSaving(true);
    setFeedback(null);
    try {
      await deleteDiseasePeriod(id);
      if (editingId === id) resetForm();
      await reload();
      setFeedback("deleted");
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-text">Status e períodos</h2>
          <p className="text-xs text-muted">Acompanhe remissão, crise e observação</p>
        </div>
        {!loading && (
          <div className="flex flex-col items-end gap-2">
            {current ? (
              <>
                <StatusBadge status={current.status} />
                <button
                  type="button"
                  onClick={() => void handleCloseCurrent()}
                  disabled={saving}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline disabled:opacity-50"
                >
                  <Check size={13} aria-hidden="true" />
                  Encerrar período atual
                </button>
              </>
            ) : (
              <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-muted">
                Sem período ativo
              </span>
            )}
          </div>
        )}
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-surface-muted/60 p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-text">
            {editingId !== undefined ? "Editar período" : "Registrar novo período"}
          </p>
          {editingId !== undefined && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs text-muted hover:text-text"
            >
              <X size={13} aria-hidden="true" />
              Cancelar
            </button>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {STATUSES.map(({ value, label }) => {
            const selected = form.status === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, status: value }))}
                aria-pressed={selected}
                className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-muted hover:text-text"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <label className="space-y-1">
            <span className="text-xs text-muted">Início</span>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm((prev) => ({ ...prev, startDate: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-muted">Fim (opcional)</span>
            <input
              type="date"
              value={form.endDate ?? ""}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, endDate: e.target.value || null }))
              }
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
        </div>
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
          placeholder="Notas sobre este período (opcional)"
          className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="button"
          onClick={() => void handleSave()}
          disabled={saving || !form.startDate}
          className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Salvando…" : editingId !== undefined ? "Salvar alterações" : "Adicionar período"}
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-text">Histórico de períodos</h3>
        {!loading && periods.length === 0 && (
          <p className="rounded-xl bg-surface-muted p-3 text-xs text-muted">
            Nenhum período registrado ainda.
          </p>
        )}
        <ul className="space-y-2">
          {periods.map((period) => (
            <li
              key={period.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-muted/50 px-3 py-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={period.status} />
                  <span className="text-xs text-muted">
                    {formatShortDate(period.startDate)} →{" "}
                    {period.endDate ? formatShortDate(period.endDate) : "atual"}
                  </span>
                </div>
                {period.notes && <p className="text-xs text-muted">{period.notes}</p>}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => startEdit(period)}
                  aria-label={`Editar período ${statusLabel(period.status)}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted hover:bg-surface hover:text-text"
                >
                  <Pencil size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(period.id ?? 0)}
                  disabled={saving}
                  aria-label="Excluir período"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-accent hover:bg-accent-soft disabled:opacity-50"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {feedback === "saved" && (
        <p role="status" className="text-xs font-medium text-primary">
          Salvo localmente ✓
        </p>
      )}
      {feedback === "deleted" && (
        <p role="status" className="text-xs font-medium text-muted">
          Período excluído.
        </p>
      )}
      {feedback === "error" && (
        <p role="alert" className="text-xs font-medium text-accent">
          Não foi possível salvar. Tente novamente.
        </p>
      )}
    </section>
  );
}
