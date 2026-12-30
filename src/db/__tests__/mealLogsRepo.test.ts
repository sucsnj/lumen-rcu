import { beforeEach, describe, expect, it } from "vitest";
import { resetDbForTests } from "@/db/client";
import {
  createMealLog,
  deleteMealLog,
  listMealLogsByDate,
  listMealLogsByDateRange,
} from "@/db/repositories/mealLogsRepo";
import { makeMealLog } from "./helpers";

beforeEach(async () => {
  await resetDbForTests();
});

describe("mealLogsRepo", () => {
  it("preserva o array de tags serializado em JSON", async () => {
    const tags = ["Lactose", "Fritura", "Doce"];
    const created = await createMealLog(makeMealLog({ triggerTags: tags }));
    expect(created.triggerTags).toEqual(tags);
    expect(created.id).toBeDefined();
  });

  it("lista por data e por intervalo em ordem cronológica", async () => {
    await createMealLog(makeMealLog({ dateTime: "2026-12-03T20:00:00", mealType: "jantar" }));
    await createMealLog(makeMealLog({ dateTime: "2026-12-01T08:00:00", mealType: "cafe" }));
    await createMealLog(makeMealLog({ dateTime: "2026-12-01T12:30:00", mealType: "almoco" }));
    await createMealLog(makeMealLog({ dateTime: "2026-12-10T12:00:00", mealType: "almoco" }));

    const day = await listMealLogsByDate("2026-12-01");
    expect(day.map((meal) => meal.mealType)).toEqual(["cafe", "almoco"]);

    const range = await listMealLogsByDateRange("2026-12-01", "2026-12-03");
    expect(range.map((meal) => meal.dateTime)).toEqual([
      "2026-12-01T08:00:00",
      "2026-12-01T12:30:00",
      "2026-12-03T20:00:00",
    ]);
  });

  it("exclui refeição por id", async () => {
    const created = await createMealLog(makeMealLog());
    expect(created.id).toBeDefined();

    await deleteMealLog(created.id as number);
    expect(await listMealLogsByDate("2026-12-01")).toHaveLength(0);
  });
});
