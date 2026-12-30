import { beforeEach, describe, expect, it } from "vitest";
import { resetDbForTests } from "@/db/client";
import {
  deleteDailyLog,
  getDailyLogByDate,
  listDailyLogsByDateRange,
  upsertDailyLog,
} from "@/db/repositories/dailyLogsRepo";
import { makeDailyLog } from "./helpers";

beforeEach(async () => {
  await resetDbForTests();
});

describe("dailyLogsRepo", () => {
  it("cria e atualiza o mesmo dia sem duplicar registro", async () => {
    const created = await upsertDailyLog(makeDailyLog({ date: "2026-12-01", bowelMovements: 2 }));
    expect(created.id).toBeDefined();

    const updated = await upsertDailyLog(
      makeDailyLog({ date: "2026-12-01", bowelMovements: 5, blood: 2, notes: "Piora" }),
    );
    expect(updated.id).toBe(created.id);
    expect(updated.bowelMovements).toBe(5);
    expect(updated.blood).toBe(2);
    expect(updated.notes).toBe("Piora");

    const all = await listDailyLogsByDateRange("2026-12-01", "2026-12-01");
    expect(all).toHaveLength(1);
  });

  it("retorna null para data inexistente e o registro para data existente", async () => {
    expect(await getDailyLogByDate("2026-12-10")).toBeNull();

    await upsertDailyLog(makeDailyLog({ date: "2026-12-10", abdominalPain: 7 }));
    const found = await getDailyLogByDate("2026-12-10");
    expect(found?.abdominalPain).toBe(7);
  });

  it("lista por intervalo respeitando limites e ordenação", async () => {
    await upsertDailyLog(makeDailyLog({ date: "2026-12-05" }));
    await upsertDailyLog(makeDailyLog({ date: "2026-12-01" }));
    await upsertDailyLog(makeDailyLog({ date: "2026-12-03" }));
    await upsertDailyLog(makeDailyLog({ date: "2026-12-09" }));

    const logs = await listDailyLogsByDateRange("2026-12-01", "2026-12-05");
    expect(logs.map((log) => log.date)).toEqual(["2026-12-01", "2026-12-03", "2026-12-05"]);
  });

  it("exclui registro por id", async () => {
    const created = await upsertDailyLog(makeDailyLog({ date: "2026-12-01" }));
    expect(created.id).toBeDefined();

    await deleteDailyLog(created.id as number);
    expect(await getDailyLogByDate("2026-12-01")).toBeNull();
  });
});
