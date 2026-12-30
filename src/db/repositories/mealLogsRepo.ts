import type { Database } from "sql.js";
import type { MealLog, MealLogInput, MealType } from "@/types/domain";
import { getDb, persistDb } from "@/db/client";

interface MealLogRow {
  id: number;
  date_time: string;
  meal_type: string;
  description: string;
  trigger_tags: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

function asMealType(value: string): MealType {
  if (value === "cafe" || value === "almoco" || value === "jantar" || value === "lanche") return value;
  return "lanche";
}

function parseTags(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
    return [];
  } catch {
    return [];
  }
}

function mapRow(row: MealLogRow): MealLog {
  return {
    id: row.id,
    dateTime: row.date_time,
    mealType: asMealType(row.meal_type),
    description: row.description,
    triggerTags: parseTags(row.trigger_tags),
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

export async function createMealLog(input: MealLogInput): Promise<MealLog> {
  const db = await getDb();
  db.run(
    `INSERT INTO meal_logs (date_time, meal_type, description, trigger_tags, notes, updated_at)
     VALUES (?, ?, ?, ?, ?, datetime('now'))`,
    [input.dateTime, input.mealType, input.description, JSON.stringify(input.triggerTags), input.notes],
  );
  await persistDb();
  const row = queryOne<MealLogRow>(db, "SELECT * FROM meal_logs WHERE id = last_insert_rowid()");
  if (!row) throw new Error("Falha ao criar meal_log");
  return mapRow(row);
}

export async function listMealLogsByDate(date: string): Promise<MealLog[]> {
  const db = await getDb();
  const rows = queryAll<MealLogRow>(
    db,
    "SELECT * FROM meal_logs WHERE date(date_time) = date(?) ORDER BY date_time ASC",
    [date],
  );
  return rows.map(mapRow);
}

export async function listMealLogsByDateRange(startDate: string, endDate: string): Promise<MealLog[]> {
  const db = await getDb();
  const rows = queryAll<MealLogRow>(
    db,
    "SELECT * FROM meal_logs WHERE date(date_time) >= date(?) AND date(date_time) <= date(?) ORDER BY date_time ASC",
    [startDate, endDate],
  );
  return rows.map(mapRow);
}

export async function deleteMealLog(id: number): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM meal_logs WHERE id = ?", [id]);
  await persistDb();
}
