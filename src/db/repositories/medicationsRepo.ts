import type { Database } from "sql.js";
import type { Medication, MedicationInput } from "@/types/domain";
import { getDb, persistDb } from "@/db/client";

interface MedicationRow {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
  active: number;
  start_date: string;
  end_date: string | null;
  notes: string;
  created_at: string;
  updated_at: string;
}

function mapRow(row: MedicationRow): Medication {
  return {
    id: row.id,
    name: row.name,
    dosage: row.dosage,
    frequency: row.frequency,
    active: row.active === 1,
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

export async function createMedication(input: MedicationInput): Promise<Medication> {
  const db = await getDb();
  db.run(
    `INSERT INTO medications (name, dosage, frequency, active, start_date, end_date, notes, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
    [input.name, input.dosage, input.frequency, input.active ? 1 : 0, input.startDate, input.endDate, input.notes],
  );
  await persistDb();
  const row = queryOne<MedicationRow>(db, "SELECT * FROM medications WHERE id = last_insert_rowid()");
  if (!row) throw new Error("Falha ao criar medication");
  return mapRow(row);
}

export async function updateMedication(id: number, input: MedicationInput): Promise<Medication> {
  const db = await getDb();
  db.run(
    `UPDATE medications
     SET name = ?, dosage = ?, frequency = ?, active = ?, start_date = ?, end_date = ?, notes = ?, updated_at = datetime('now')
     WHERE id = ?`,
    [input.name, input.dosage, input.frequency, input.active ? 1 : 0, input.startDate, input.endDate, input.notes, id],
  );
  await persistDb();
  const row = queryOne<MedicationRow>(db, "SELECT * FROM medications WHERE id = ?", [id]);
  if (!row) throw new Error("Medication não encontrada");
  return mapRow(row);
}

export async function listMedications(): Promise<Medication[]> {
  const db = await getDb();
  const rows = queryAll<MedicationRow>(
    db,
    "SELECT * FROM medications ORDER BY active DESC, start_date DESC, id DESC",
  );
  return rows.map(mapRow);
}

export async function deleteMedication(id: number): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM medications WHERE id = ?", [id]);
  await persistDb();
}
