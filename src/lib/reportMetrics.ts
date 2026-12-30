import type { DailyLog, MealLog } from "@/types/domain";

export interface DailyStats {
  daysRegistered: number;
  avgBowelMovements: string;
  bloodDays: number;
  urgencyDays: number;
  avgAbdominalPain: string;
  menstruatingDays: number;
}

export interface TagCount {
  tag: string;
  count: number;
}

export function formatAverage(values: number[]): string {
  if (values.length === 0) return "—";
  const total = values.reduce((sum, value) => sum + value, 0);
  return (total / values.length).toFixed(1).replace(".", ",");
}

export function computeDailyStats(logs: DailyLog[]): DailyStats {
  return {
    daysRegistered: logs.length,
    avgBowelMovements: formatAverage(logs.map((log) => log.bowelMovements)),
    bloodDays: logs.filter((log) => log.blood > 0).length,
    urgencyDays: logs.filter((log) => log.urgency).length,
    avgAbdominalPain: formatAverage(logs.map((log) => log.abdominalPain)),
    menstruatingDays: logs.filter((log) => log.menstruating).length,
  };
}

export function computeTopTriggerTags(meals: MealLog[], limit = 5): TagCount[] {
  const counts = new Map<string, number>();
  for (const meal of meals) {
    for (const tag of meal.triggerTags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "pt-BR"))
    .slice(0, limit);
}

export function overlapsRange(
  start: string,
  end: string | null,
  rangeStart: string,
  rangeEnd: string,
): boolean {
  if (start > rangeEnd) return false;
  if (end !== null && end < rangeStart) return false;
  return true;
}
