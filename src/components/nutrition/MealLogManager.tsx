"use client";

import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2, X } from "lucide-react";
import type { MealLog, MealLogInput, MealType } from "@/types/domain";
import { createMealLog, deleteMealLog, listMealLogsByDate } from "@/db/repositories/mealLogsRepo";
import { formatLongDate, shiftIsoDate, todayIso } from "@/lib/date";

const MEAL_TYPES: { value: MealType; label: string }[] = [
  { value: "cafe", label: "Café" },
  { value: "almoco", label: "Almoço" },
  { value: "jantar", label: "Jantar" },
  { value: "lanche", label: "Lanche" },
];

const MEAL_LABELS: Record<MealType, string> = {
  cafe: "Café",
  almoco: "Almoço",
  jantar: "Jantar",
  lanche: "Lanche",
};

const PRESET_TAGS = [
  "Lactose",
  "Glúten",
  "Apimentado",
  "Café",
  "Fritura",
  "Ultraprocessado",
  "Fibra alta",
  "Álcool",
  "Doce",
];

function currentTimeIso(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function formatMealTime(dateTime: string): string {
  const timePart = dateTime.split("T")[1];
  if (!timePart) return "";
  return timePart.slice(0, 5);
}

function defaultForm(date: string): MealLogInput {
  return {
    dateTime: `${date}T${currentTimeIso()}:00`,
    mealType: "almoco",
    description: "",
    triggerTags: [],
    notes: "",
  };
}

export function MealLogManager() {
  const today = todayIso();
  const [date, setDate] = useState(today);
  const [meals, setMeals] = useState<MealLog[]>([]);
  const [form, setForm] = useState<MealLogInput>(() => defaultForm(today));
  const [customTag, setCustomTag] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<"added" | "deleted" | "error" | null>(null);

  const loadMeals = useCallback(async (targetDate: string) => {
    setLoading(true);
    setDate(targetDate);
    setForm(defaultForm(targetDate));
    setFeedback(null);
    const rows = await listMealLogsByDate(targetDate);
    setMeals(rows);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      const rows = await listMealLogsByDate(today);
      if (!active) return;
      setMeals(rows);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [today]);

  function toggleTag(tag: string) {
    setForm((prev) => ({
      ...prev,
      triggerTags: prev.triggerTags.includes(tag)
        ? prev.triggerTags.filter((t) => t !== tag)
        : [...prev.triggerTags, tag],
    }));
    setFeedback(null);
  }

  function addCustomTag() {
    const tag = customTag.trim();
    if (!tag) return;
    if (!form.triggerTags.includes(tag)) {
      setForm((prev) => ({ ...prev, triggerTags: [...prev.triggerTags, tag] }));
    }
    setCustomTag("");
    setFeedback(null);
  }

  async function handleAdd() {
    if (!form.description.trim()) return;
    setSaving(true);
    setFeedback(null);
    try {
      await createMealLog({ ...form, description: form.description.trim() });
      const rows = await listMealLogsByDate(date);
      setMeals(rows);
      setForm(defaultForm(date));
      setCustomTag("");
      setFeedback("added");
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
      await deleteMealLog(id);
      const rows = await listMealLogsByDate(date);
      setMeals(rows);
      setFeedback("deleted");
    } catch {
      setFeedback("error");
    } finally {
      setSaving(false);
    }
  }

  const canGoForward = date < today;

  return (
    <div className="space-y-4">
      <section className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm">
        <button
          type="button"
          onClick={() => void loadMeals(shiftIsoDate(date, -1))}
          aria-label="Dia anterior"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-text transition-colors hover:bg-accent-soft"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="text-center">
          <p className="text-xs font-medium text-primary uppercase">Refeições de</p>
          <p className="text-base font-semibold capitalize text-text">{formatLongDate(date)}</p>
        </div>
        <button
          type="button"
          onClick={() => void loadMeals(shiftIsoDate(date, 1))}
          disabled={!canGoForward}
          aria-label="Próximo dia"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-text transition-colors hover:bg-accent-soft disabled:opacity-40 disabled:hover:bg-surface-muted"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-sm">
          <h2 className="text-base font-semibold text-text">Adicionar refeição</h2>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted">Tipo</p>
            <div className="grid grid-cols-4 gap-2">
              {MEAL_TYPES.map(({ value, label }) => {
                const selected = form.mealType === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, mealType: value }))}
                    aria-pressed={selected}
                    className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition-colors ${
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface-muted text-muted hover:text-text"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="meal-description" className="text-xs font-medium text-muted">
              O que você comeu?
            </label>
            <input
              id="meal-description"
              type="text"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Ex.: arroz com frango e legumes"
              className="w-full rounded-2xl border border-border bg-surface-muted/60 px-4 py-3 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted">Gatilhos / suspeitas (toque para marcar)</p>
            <div className="flex flex-wrap gap-2">
              {PRESET_TAGS.map((tag) => {
                const selected = form.triggerTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    aria-pressed={selected}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "border-accent bg-accent-soft text-text"
                        : "border-border bg-surface-muted text-muted hover:text-text"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
              {form.triggerTags
                .filter((tag) => !PRESET_TAGS.includes(tag))
                .map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    aria-pressed
                    className="inline-flex items-center gap-1 rounded-full border border-accent bg-accent-soft px-3 py-1.5 text-xs font-medium text-text"
                  >
                    {tag}
                    <X size={12} aria-hidden="true" />
                  </button>
                ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomTag();
                  }
                }}
                placeholder="Outro gatilho…"
                aria-label="Adicionar tag customizada"
                className="min-w-0 flex-1 rounded-2xl border border-border bg-surface-muted/60 px-4 py-2.5 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                type="button"
                onClick={addCustomTag}
                className="inline-flex items-center gap-1 rounded-2xl border border-border bg-surface-muted px-3 py-2.5 text-xs font-medium text-text hover:bg-accent-soft"
              >
                <Plus size={15} aria-hidden="true" />
                Tag
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="meal-notes" className="text-xs font-medium text-muted">
              Observações (opcional)
            </label>
            <textarea
              id="meal-notes"
              rows={2}
              value={form.notes}
              onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Como se sentiu depois desta refeição?"
              className="w-full rounded-2xl border border-border bg-surface-muted/60 px-4 py-3 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <button
            type="button"
            onClick={() => void handleAdd()}
            disabled={saving || !form.description.trim()}
            className="w-full rounded-2xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Salvando…" : "Adicionar refeição"}
          </button>
          {feedback === "added" && (
            <p role="status" className="text-center text-xs font-medium text-primary">
              Refeição salva localmente ✓
            </p>
          )}
          {feedback === "deleted" && (
            <p role="status" className="text-center text-xs font-medium text-muted">
              Refeição excluída.
            </p>
          )}
          {feedback === "error" && (
            <p role="alert" className="text-center text-xs font-medium text-accent">
              Não foi possível salvar. Tente novamente.
            </p>
          )}
        </section>

        <section className="space-y-3">
          <div className="px-1">
            <h2 className="text-base font-semibold text-text">Refeições do dia</h2>
            <p className="text-xs text-muted">
              {loading ? "Carregando…" : `${meals.length} ${meals.length === 1 ? "registro" : "registros"}`}
            </p>
          </div>
          {!loading && meals.length === 0 && (
            <div className="rounded-2xl border border-border bg-surface-muted p-5 text-sm text-muted">
              Nenhuma refeição anotada neste dia.
            </div>
          )}
          <ul className="space-y-3">
            {meals.map((meal) => (
              <li
                key={meal.id}
                className="rounded-2xl border border-border bg-surface p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-primary">
                      {formatMealTime(meal.dateTime)} · {MEAL_LABELS[meal.mealType]}
                    </p>
                    <p className="text-sm font-semibold text-text">{meal.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDelete(meal.id ?? 0)}
                    disabled={saving}
                    aria-label="Excluir refeição"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-accent transition-colors hover:bg-accent-soft disabled:opacity-50"
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
                {meal.triggerTags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {meal.triggerTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {meal.notes && <p className="mt-3 text-xs leading-5 text-muted">{meal.notes}</p>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
