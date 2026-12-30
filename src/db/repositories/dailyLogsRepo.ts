import type { Database } from "sql.js";
import type { BloodLevel, BristolScale, DailyLog, DailyLogInput, Score0to10 } from "@/types/domain";
import { getDb, persistDb } from "@/db/client";

interface DailyLogRow {
  id: number;
  date: string;
  bristol_scale: number | null;
  bowel_movements: number;
  urgency: number;
  blood: number;
  mucus: number;
  abdominal_pain: number;
  fatigue: number;
  stress: number;
  menstruating: number;
  notes: string;
  created_at: string;
  updated_at: string;
}

function toBool(value: number): boolean {
  return value === 1;
}

function toInt(value: boolean): number {
  return value ? 1 : 0;
}

function asBristol(value: number | null): BristolScale | null {
  if (value === null) return null;
  if (value >= 1 && value <= 7) return value as BristolScale;
  return null;
}

function asBlood(value: number): BloodLevel {
  if (value === 0 || value === 1 || value === 2 || value === 3) return value;
  return 0;
}

function asScore(value: number): Score0to10 {
  if (Number.isInteger(value) && value >= 0 && value <= 10) return value as Score0to10;
  return 0;
}

function mapRow(row: DailyLogRow): DailyLog {
  return {
    id: row.id,
    date: row.date,
    bristolScale: asBristol(row.bristol_scale),
    bowelMovements: row.bowel_movements,
    urgency: toBool(row.urgency),
    blood: asBlood(row.blood),
    mucus: toBool(row.mucus),
    abdominalPain: asScore(row.abdominal_pain),
    fatigue: asScore(row.fatigue),
    stress: asScore(row.stress),
    menstruating: toBool(row.menstruating),
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function queryAll<T>(db: Database, sql: string, params: (string | number | null)[] = []): T[] {
  const stmt = db.prepare(sql);
  try {
    stmt.bind(params);
    const rows: T[] = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject() as unknown as T);
    }
    return rows;
  } finally {
    stmt.free();
  }
}

function queryOne<T>(db: Database, sql: string, params: (string | number | null)[] = []): T | null {
  const rows = queryAll<T>(db, sql, params);
  return rows[0] ?? null;
}

export async function upsertDailyLog(input: DailyLogInput): Promise<DailyLog> {
  const db = await getDb();
  db.run(
    `INSERT INTO daily_logs (
      date, bristol_scale, bowel_movements, urgency, blood, mucus,
      abdominal_pain, fatigue, stress, menstruating, notes, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
    ON CONFLICT(date) DO UPDATE SET
      bristol_scale = excluded.bristol_scale,
      bowel_movements = excluded.bowel_movements,
      urgency = excluded.urgency,
      blood = excluded.blood,
      mucus = excluded.mucus,
      abdominal_pain = excluded.abdominal_pain,
      fatigue = excluded.fatigue,
      stress = excluded.stress,
      menstruating = excluded.menstruating,
      notes = excluded.notes,
      updated_at = datetime('now')`,
    [
      input.date,
      input.bristolScale,
      input.bowelMovements,
      toInt(input.urgency),
      input.blood,
      toInt(input.mucus),
      input.abdominalPain,
      input.fatigue,
      input.stress,
      toInt(input.menstruating),
      input.notes,
    ],
  );
  await persistDb();
  const row = queryOne<DailyLogRow>(db, "SELECT * FROM daily_logs WHERE date = ?", [input.date]);
  if (!row) throw new Error("Falha ao salvar daily_log");
  return mapRow(row);
}

export async function getDailyLogByDate(date: string): Promise<DailyLog | null> {
  const db = await getDb();
  const row = queryOne<DailyLogRow>(db, "SELECT * FROM daily_logs WHERE date = ?", [date]);
  return row ? mapRow(row) : null;
}

export async function listDailyLogsByDateRange(startDate: string, endDate: string): Promise<DailyLog[]> {
  const db = await getDb();
  const rows = queryAll<DailyLogRow>(
    db,
    "SELECT * FROM daily_logs WHERE date >= ? AND date <= ? ORDER BY date ASC",
    [startDate, endDate],
  );
  return rows.map(mapRow);
}

export async function deleteDailyLog(id: number): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM daily_logs WHERE id = ?", [id]);
  await persistDb();
}
