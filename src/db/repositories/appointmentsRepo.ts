import type { Database } from "sql.js";
import type { AppointmentExam, AppointmentExamInput, AppointmentType } from "@/types/domain";
import { getDb, persistDb } from "@/db/client";

interface AppointmentRow {
  id: number;
  type: string;
  date: string;
  title: string;
  summary: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

function asType(value: string): AppointmentType {
  if (value === "consulta" || value === "exame") return value;
  return "consulta";
}

function mapRow(row: AppointmentRow): AppointmentExam {
  return {
    id: row.id,
    type: asType(row.type),
    date: row.date,
    title: row.title,
    summary: row.summary,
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

export async function createAppointmentExam(input: AppointmentExamInput): Promise<AppointmentExam> {
  const db = await getDb();
  db.run(
    `INSERT INTO appointments_exams (type, date, title, summary, notes, updated_at)
     VALUES (?, ?, ?, ?, ?, datetime('now'))`,
    [input.type, input.date, input.title, input.summary, input.notes],
  );
  await persistDb();
  const row = queryOne<AppointmentRow>(db, "SELECT * FROM appointments_exams WHERE id = last_insert_rowid()");
  if (!row) throw new Error("Falha ao criar appointment/exam");
  return mapRow(row);
}

export async function updateAppointmentExam(id: number, input: AppointmentExamInput): Promise<AppointmentExam> {
  const db = await getDb();
  db.run(
    `UPDATE appointments_exams
     SET type = ?, date = ?, title = ?, summary = ?, notes = ?, updated_at = datetime('now')
     WHERE id = ?`,
    [input.type, input.date, input.title, input.summary, input.notes, id],
  );
  await persistDb();
  const row = queryOne<AppointmentRow>(db, "SELECT * FROM appointments_exams WHERE id = ?", [id]);
  if (!row) throw new Error("Appointment/exam não encontrado");
  return mapRow(row);
}

export async function listAppointmentsExams(): Promise<AppointmentExam[]> {
  const db = await getDb();
  const rows = queryAll<AppointmentRow>(
    db,
    "SELECT * FROM appointments_exams ORDER BY date DESC, id DESC",
  );
  return rows.map(mapRow);
}

export async function deleteAppointmentExam(id: number): Promise<void> {
  const db = await getDb();
  db.run("DELETE FROM appointments_exams WHERE id = ?", [id]);
  await persistDb();
}
