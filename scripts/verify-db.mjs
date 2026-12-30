import assert from "node:assert/strict";

process.env.LUMEN_DB_IN_MEMORY = "1";

const client = await import("../src/db/client.ts");
const daily = await import("../src/db/repositories/dailyLogsRepo.ts");
const meals = await import("../src/db/repositories/mealLogsRepo.ts");
const periods = await import("../src/db/repositories/periodsRepo.ts");
const meds = await import("../src/db/repositories/medicationsRepo.ts");
const appts = await import("../src/db/repositories/appointmentsRepo.ts");

await client.resetDbForTests();

const log = await daily.upsertDailyLog({
  date: "2026-12-29",
  bristolScale: 6,
  bowelMovements: 4,
  urgency: true,
  blood: 1,
  mucus: true,
  abdominalPain: 5,
  fatigue: 6,
  stress: 4,
  menstruating: false,
  notes: "dia difícil",
});
assert.equal(log.date, "2026-12-29");
assert.equal(log.urgency, true);

const fetched = await daily.getDailyLogByDate("2026-12-29");
assert.ok(fetched);
assert.equal(fetched?.bowelMovements, 4);

const updated = await daily.upsertDailyLog({
  date: "2026-12-29",
  bristolScale: 5,
  bowelMovements: 2,
  urgency: false,
  blood: 0,
  mucus: false,
  abdominalPain: 3,
  fatigue: 4,
  stress: 2,
  menstruating: false,
  notes: "melhorou",
});
assert.equal(updated.bowelMovements, 2);
const range = await daily.listDailyLogsByDateRange("2026-12-01", "2026-12-31");
assert.equal(range.length, 1);

const meal = await meals.createMealLog({
  dateTime: "2026-12-29T12:30:00.000Z",
  mealType: "almoco",
  description: "arroz, frango, cenoura",
  triggerTags: ["lactose?"],
  notes: "ok",
});
assert.ok(meal.id);
const mealsByDay = await meals.listMealLogsByDate("2026-12-29");
assert.equal(mealsByDay.length, 1);
assert.deepEqual(mealsByDay[0].triggerTags, ["lactose?"]);

const period = await periods.createDiseasePeriod({
  status: "crise",
  startDate: "2026-12-20",
  endDate: null,
  notes: "inicio",
});
assert.ok(period.id);
const current = await periods.getCurrentDiseasePeriod();
assert.equal(current?.status, "crise");
const closed = await periods.updateDiseasePeriod(period.id ?? 0, {
  status: "observacao",
  startDate: "2026-12-20",
  endDate: "2026-12-28",
  notes: "fechado",
});
assert.equal(closed.endDate, "2026-12-28");

const med = await meds.createMedication({
  name: "Mesalazina",
  dosage: "800mg",
  frequency: "3x/dia",
  active: true,
  startDate: "2026-01-01",
  endDate: null,
  notes: "",
});
assert.ok(med.id);
const medUpdated = await meds.updateMedication(med.id ?? 0, {
  name: "Mesalazina",
  dosage: "800mg",
  frequency: "2x/dia",
  active: false,
  startDate: "2026-01-01",
  endDate: "2026-12-01",
  notes: "suspensa",
});
assert.equal(medUpdated.active, false);

const appt = await appts.createAppointmentExam({
  type: "exame",
  date: "2026-12-15",
  title: "Calprotectina fecal",
  summary: "350 ug/g",
  notes: "",
});
assert.equal(appt.type, "exame");
const apptsList = await appts.listAppointmentsExams();
assert.equal(apptsList.length, 1);

const backup = await client.exportBackupBytes();
assert.ok(backup instanceof Uint8Array);
assert.ok(backup.length > 0);
await client.importBackupBytes(backup);
const afterImport = await daily.getDailyLogByDate("2026-12-29");
assert.equal(afterImport?.notes, "melhorou");

await client.closeDbForTests();
console.log("DB_VERIFY_OK");
