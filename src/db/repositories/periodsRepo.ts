import type { Database } from "sql.js";
import type { DiseasePeriod, DiseasePeriodInput, PeriodStatus } from "@/types/domain";
import { getDb, persistDb } from "@/db/client";

interface DiseasePeriodRow {
  id: number;
  status: string;
  start_date: string;
  end_date: string | null;
  notes: string;
  created_at: string;
  updated_at: string;
}

function asStatus(value: string): PeriodStatus {
  if (value === "remissao" || value === "crise" || value === "observacao") return value;
  return "observacao";
}

function mapRow(row: DiseasePeriodRow): DiseasePeriod {
  return {
    id: row.id,
    status: asStatus(row.status),
    startDate: row.start_date,
    endDate: row.end_date,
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
    while (stmt.step()) rows.push(stmt.getAsObject() as unknown as T);
    return rows;
  } finally {
    stmt.free();
  }
}

function queryOne<T>(db: Database, sql: string, params: (string | number | null)[] = []): T | null {
  const rows = queryAll<T>(db, sql, params);
  return rows[0] ?? null;
}

export async function createDiseasePeriod(input: DiseasePeriodInput): Promise<DiseasePeriod> {
  const db = await getDb();
  db.run(
    `INSERT INTO disease_periods (status, start_date, end_date, notes, updated_at)
     VALUES (?, ?, ?, ?, datetime('now'))`,
    [input.status, input.startDate, input.endDate, input.notes],
  );
  await persistDb();
  const row = queryOne<DiseasePeriodRow>(db, "SELECT * FROM disease_periods WHERE id = last_insert_rowid()");
  if (!row) throw new Error("Falha ao criar disease_period");
  return mapRow(row);
}

export async function updateDiseasePeriod(id: number, input: DiseasePeriodInput): Promise<DiseasePeriod> {
  const db = await getDb();
  db.run(
    `UPDATE disease_periods
     SET status = ?, start_date = ?, end_date = ?, notes = ?, updated_at = datetime('now')
     WHERE id = ?`,
    [input.status, input.startDate, input.endDate, input.notes, id],
  );
  await persistDb();
  const row = queryOne<DiseasePeriodRow>(db, "SELECT * FROM disease_periods WHERE id = ?", [id]);
  if (!row) throw new Error("Disease period não encontrado");
  return mapRow(row);
}

export async function listDiseasePeriods(): Promise<DiseasePeriod[]> {
  const db = await getDb();
  const rows = queryAll<DiseasePeriodRow>(
    db,
    "SELECT * FROM disease_periods ORDER BY start_date DESC, id DESC",
  );
  return rows.map(mapRow);
}

export async function getCurrentDiseasePeriod(): Promise<DiseasePeriod | null> {
  const db = await getDb();
  const row = queryOne<DiseasePeriodRow>(
    db,
    "SELECT * FROM disease_periods WHERE end_date IS NULL ORDER BY start_date DESC, id DESC LIMIT 1",
  );
  return row ? mapRow(row) : null;
}

export async function deleteDiseasePeriod(id: number): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM disease_periods WHERE id = ?", [id]);
  await persistDb();
}
