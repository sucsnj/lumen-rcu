import { beforeEach, describe, expect, it } from "vitest";
import { exportBackupBytes, importBackupBytes, resetDbForTests } from "@/db/client";
import { createAppointmentExam, listAppointmentsExams } from "@/db/repositories/appointmentsRepo";
import { upsertDailyLog, getDailyLogByDate } from "@/db/repositories/dailyLogsRepo";
import { createMealLog, listMealLogsByDate } from "@/db/repositories/mealLogsRepo";
import { createMedication, listMedications } from "@/db/repositories/medicationsRepo";
import { createDiseasePeriod, getCurrentDiseasePeriod } from "@/db/repositories/periodsRepo";
import { makeAppointment, makeDailyLog, makeMealLog, makeMedication, makePeriod } from "./helpers";

beforeEach(async () => {
  await resetDbForTests();
});

describe("backup local (.sqlite)", () => {
  it("exporta e restaura todos os registros íntegros entre tabelas", async () => {
    await upsertDailyLog(makeDailyLog({ date: "2026-12-01", blood: 2, notes: "Dia difícil" }));
    await createMealLog(makeMealLog({ triggerTags: ["Lactose", "Café"] }));
    await createDiseasePeriod(makePeriod({ status: "crise", startDate: "2026-11-25" }));
    await createMedication(makeMedication({ name: "Mesalazina" }));
    await createAppointmentExam(makeAppointment({ type: "exame", title: "Calprotectina Fecal" }));

    const bytes = await exportBackupBytes();
    expect(bytes.byteLength).toBeGreaterThan(0);

    await resetDbForTests();
    expect(await getDailyLogByDate("2026-12-01")).toBeNull();
    expect(await listAppointmentsExams()).toHaveLength(0);

    await importBackupBytes(bytes);

    const daily = await getDailyLogByDate("2026-12-01");
    expect(daily?.blood).toBe(2);
    expect(daily?.notes).toBe("Dia difícil");

    const meals = await listMealLogsByDate("2026-12-01");
    expect(meals).toHaveLength(1);
    expect(meals[0].triggerTags).toEqual(["Lactose", "Café"]);

    expect((await getCurrentDiseasePeriod())?.status).toBe("crise");
    expect((await listMedications())[0].name).toBe("Mesalazina");
    expect((await listAppointmentsExams())[0].title).toBe("Calprotectina Fecal");
  });
});
