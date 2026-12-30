"use client";

import { useCallback, useEffect, useState } from "react";
import { Pause, Play, Trash2 } from "lucide-react";
import type { Medication, MedicationInput } from "@/types/domain";
import {
  createMedication,
  deleteMedication,
  listMedications,
  updateMedication,
} from "@/db/repositories/medicationsRepo";
import { formatShortDate, todayIso } from "@/lib/date";

function emptyForm(): MedicationInput {
  return {
    name: "",
    dosage: "",
    frequency: "",
    active: true,
    startDate: todayIso(),
    endDate: null,
    notes: "",
  };
}

function MedicationItem({
  med,
  busy,
  onToggle,
  onDelete,
}: {
  med: Medication;
  busy: boolean;
  onToggle: (med: Medication) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <li className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-muted/50 px-3 py-3">
      <div className="space-y-1">
        <p className="text-sm font-semibold text-text">{med.name}</p>
        <p className="text-xs text-muted">
          {[med.dosage, med.frequency].filter(Boolean).join(" · ") || "Sem posologia"}
        </p>
        <p className="text-[11px] text-muted">
          Desde {formatShortDate(med.startDate)}
          {med.endDate ? ` até ${formatShortDate(med.endDate)}` : ""}
        </p>
        {med.notes && <p className="text-xs text-muted">{med.notes}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={() => onToggle(med)}
          disabled={busy}
          aria-label={med.active ? "Finalizar medicação" : "Reativar medicação"}
          title={med.active ? "Finalizar" : "Reativar"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-primary hover:bg-accent-soft disabled:opacity-50"
        >
          {med.active ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => onDelete(med.id ?? 0)}
          disabled={busy}
          aria-label="Excluir medicação"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-accent hover:bg-accent-soft disabled:opacity-50"
        >
          <Trash2 size={14} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

export function MedicationsSection() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [form, setForm] = useState<MedicationInput>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<"saved" | "deleted" | "error" | null>(null);

  const reload = useCallback(async () => {
    const rows = await listMedications();
    setMedications(rows);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      const rows = await listMedications();
      if (!active) return;
      setMedications(rows);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleAdd() {
    if (!form.name.trim()) return;
    setSaving(true);
    setFeedback(null);
    try {
      await createMedication({
        ...form,
        name: form.name.trim(),
        endDate: form.active ? null : form.endDate,
      });
      setForm(emptyForm());
      await reload();
      setFeedback("saved");
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(med: Medication) {
    setSaving(true);
    setFeedback(null);
    try {
      const nextActive = !med.active;
      await updateMedication(med.id ?? 0, {
        name: med.name,
        dosage: med.dosage,
        frequency: med.frequency,
        active: nextActive,
        startDate: med.startDate,
        endDate: nextActive ? null : todayIso(),
        notes: med.notes,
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
      await deleteMedication(id);
      await reload();
      setFeedback("deleted");
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  const active = medications.filter((m) => m.active);
  const finished = medications.filter((m) => !m.active);

  return (
    <section className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div>
        <h2 className="text-base font-semibold text-text">Medicações</h2>
        <p className="text-xs text-muted">Tratamentos ativos e finalizados</p>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-surface-muted/60 p-4">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <label className="space-y-1">
            <span className="text-xs text-muted">Nome</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Ex.: Mesalazina"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-muted">Dosagem</span>
            <input
              type="text"
              value={form.dosage}
              onChange={(e) => setForm((prev) => ({ ...prev, dosage: e.target.value }))}
              placeholder="Ex.: 800mg"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-muted">Frequência</span>
            <input
              type="text"
              value={form.frequency}
              onChange={(e) => setForm((prev) => ({ ...prev, frequency: e.target.value }))}
              placeholder="Ex.: 3x/dia"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-muted">Data de início</span>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm((prev) => ({ ...prev, startDate: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
        </div>
        <textarea
          rows={2}
          value={form.notes}
          onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
          placeholder="Notas (opcional)"
          className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          type="button"
          onClick={() => void handleAdd()}
          disabled={saving || !form.name.trim()}
          className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Salvando…" : "Adicionar medicação"}
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-primary">Ativas ({active.length})</h3>
        {!loading && active.length === 0 && (
          <p className="rounded-xl bg-surface-muted p-3 text-xs text-muted">
            Nenhuma medicação ativa.
          </p>
        )}
        <ul className="space-y-2">
          {active.map((med) => (
            <MedicationItem
              key={med.id}
              med={med}
              busy={saving}
              onToggle={(m) => void handleToggle(m)}
              onDelete={(id) => void handleDelete(id)}
            />
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-muted">Finalizadas ({finished.length})</h3>
        {!loading && finished.length === 0 && (
          <p className="rounded-xl bg-surface-muted p-3 text-xs text-muted">
            Nenhuma medicação finalizada.
          </p>
        )}
        <ul className="space-y-2">
          {finished.map((med) => (
            <MedicationItem
              key={med.id}
              med={med}
              busy={saving}
              onToggle={(m) => void handleToggle(m)}
              onDelete={(id) => void handleDelete(id)}
            />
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
          Medicação excluída.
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
