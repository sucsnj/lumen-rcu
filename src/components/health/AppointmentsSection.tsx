"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Trash2, X } from "lucide-react";
import type { AppointmentExam, AppointmentExamInput, AppointmentType } from "@/types/domain";
import {
  createAppointmentExam,
  deleteAppointmentExam,
  listAppointmentsExams,
  updateAppointmentExam,
} from "@/db/repositories/appointmentsRepo";
import { formatShortDate, todayIso } from "@/lib/date";

const TYPES: { value: AppointmentType; label: string }[] = [
  { value: "consulta", label: "Consulta" },
  { value: "exame", label: "Exame" },
];

function emptyForm(): AppointmentExamInput {
  return {
    type: "consulta",
    date: todayIso(),
    title: "",
    summary: "",
    notes: "",
  };
}

function toInput(item: AppointmentExam): AppointmentExamInput {
  return {
    type: item.type,
    date: item.date,
    title: item.title,
    summary: item.summary,
    notes: item.notes,
  };
}

export function AppointmentsSection() {
  const [items, setItems] = useState<AppointmentExam[]>([]);
  const [form, setForm] = useState<AppointmentExamInput>(emptyForm);
  const [editingId, setEditingId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<"saved" | "deleted" | "error" | null>(null);

  const reload = useCallback(async () => {
    const rows = await listAppointmentsExams();
    setItems(rows);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      const rows = await listAppointmentsExams();
      if (!active) return;
      setItems(rows);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  function startEdit(item: AppointmentExam) {
    setEditingId(item.id);
    setForm(toInput(item));
    setFeedback(null);
  }

  function resetForm() {
    setEditingId(undefined);
    setForm(emptyForm());
    setFeedback(null);
  }

  async function handleSave() {
    if (!form.title.trim() || !form.date) return;
    setSaving(true);
    setFeedback(null);
    try {
      if (editingId !== undefined) {
        await updateAppointmentExam(editingId, {
          ...form,
          title: form.title.trim(),
        });
      } else {
        await createAppointmentExam({
          ...form,
          title: form.title.trim(),
        });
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

  async function handleDelete(id: number) {
    setSaving(true);
    setFeedback(null);
    try {
      await deleteAppointmentExam(id);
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
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-text">Consultas &amp; Exames</h2>
          <p className="text-xs text-muted">Resultados, condutas e histórico de atendimentos</p>
        </div>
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

      <div className="space-y-3 rounded-2xl border border-border bg-surface-muted/60 p-4">
        <div className="grid grid-cols-2 gap-2">
          {TYPES.map(({ value, label }) => {
            const selected = form.type === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, type: value }))}
                aria-pressed={selected}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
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
            <span className="text-xs text-muted">Data</span>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-muted">Título / Médico</span>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Ex.: Consulta Gastro"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
        </div>
        <input
          type="text"
          value={form.summary}
          onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
          placeholder="Resultado / resumo (ex.: calprotectina 350 ug/g)"
          aria-label="Resultado ou resumo"
          className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
          placeholder="Notas (opcional)"
          className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="button"
          onClick={() => void handleSave()}
          disabled={saving || !form.title.trim() || !form.date}
          className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Salvando…" : editingId !== undefined ? "Salvar alterações" : "Adicionar registro"}
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-text">Histórico</h3>
        {!loading && items.length === 0 && (
          <p className="rounded-xl bg-surface-muted p-3 text-xs text-muted">
            Nenhuma consulta ou exame registrado ainda.
          </p>
        )}
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-muted/50 px-3 py-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.type === "consulta"
                        ? "bg-accent-soft text-accent"
                        : "bg-primary/15 text-primary"
                    }`}
                  >
                    {item.type === "consulta" ? "Consulta" : "Exame"}
                  </span>
                  <span className="text-xs text-muted">{formatShortDate(item.date)}</span>
                </div>
                <p className="text-sm font-semibold text-text">{item.title}</p>
                {item.summary && <p className="text-xs text-text/90">{item.summary}</p>}
                {item.notes && <p className="text-xs text-muted">{item.notes}</p>}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  aria-label="Editar consulta ou exame"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted hover:bg-surface hover:text-text"
                >
                  <Pencil size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(item.id ?? 0)}
                  disabled={saving}
                  aria-label="Excluir consulta ou exame"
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
          Registro excluído.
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
