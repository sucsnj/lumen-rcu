import { describe, expect, it } from "vitest";
import type { DailyLog, MealLog } from "@/types/domain";
import {
  computeDailyStats,
  computeTopTriggerTags,
  formatAverage,
  overlapsRange,
} from "@/lib/reportMetrics";

function dailyLog(overrides: Partial<DailyLog> = {}): DailyLog {
  return {
    date: "2026-12-01",
    bristolScale: 4,
    bowelMovements: 2,
    urgency: false,
    blood: 0,
    mucus: false,
    abdominalPain: 2,
    fatigue: 2,
    stress: 2,
    menstruating: false,
    notes: "",
    ...overrides,
  };
}

function mealLog(tags: string[]): MealLog {
  return {
    dateTime: "2026-12-01T12:30:00",
    mealType: "almoco",
    description: "Refeição",
    triggerTags: tags,
    notes: "",
  };
}

describe("reportMetrics", () => {
  it("não gera NaN nem divide por zero em período vazio", () => {
    expect(formatAverage([])).toBe("—");
    expect(computeDailyStats([])).toEqual({
      daysRegistered: 0,
      avgBowelMovements: "—",
      bloodDays: 0,
      urgencyDays: 0,
      avgAbdominalPain: "—",
      menstruatingDays: 0,
    });
    expect(computeTopTriggerTags([])).toEqual([]);
  });

  it("calcula médias, contagens e agrega múltiplos dias", () => {
    const logs = [
      dailyLog({ date: "2026-12-01", bowelMovements: 2, blood: 0, urgency: false, abdominalPain: 2, menstruating: false }),
      dailyLog({ date: "2026-12-02", bowelMovements: 4, blood: 1, urgency: true, abdominalPain: 6, menstruating: true }),
      dailyLog({ date: "2026-12-03", bowelMovements: 3, blood: 2, urgency: true, abdominalPain: 4, menstruating: true }),
    ];

    expect(computeDailyStats(logs)).toEqual({
      daysRegistered: 3,
      avgBowelMovements: "3,0",
      bloodDays: 2,
      urgencyDays: 2,
      avgAbdominalPain: "4,0",
      menstruatingDays: 2,
    });
  });

  it("ordena top gatilhos por frequência e limita resultados", () => {
    const meals = [
      mealLog(["Lactose", "Café"]),
      mealLog(["Lactose", "Fritura"]),
      mealLog(["Lactose", "Café"]),
      mealLog(["Glúten"]),
    ];

    expect(computeTopTriggerTags(meals, 3)).toEqual([
      { tag: "Lactose", count: 3 },
      { tag: "Café", count: 2 },
      { tag: "Fritura", count: 1 },
    ]);
    expect(computeTopTriggerTags(meals)).toHaveLength(4);
  });

  it("verifica sobreposição de períodos com o intervalo do relatório", () => {
    expect(overlapsRange("2026-11-01", "2026-12-05", "2026-12-01", "2026-12-30")).toBe(true);
    expect(overlapsRange("2026-12-10", null, "2026-12-01", "2026-12-30")).toBe(true);
    expect(overlapsRange("2026-10-01", "2026-11-30", "2026-12-01", "2026-12-30")).toBe(false);
    expect(overlapsRange("2027-01-01", null, "2026-12-01", "2026-12-30")).toBe(false);
  });
});
