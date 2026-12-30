import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";
import { SCHEMA_SQL } from "./schema";

const DB_STORAGE_KEY = "lumen-rcu-db";

let dbPromise: Promise<Database> | null = null;
let sqlPromise: Promise<SqlJsStatic> | null = null;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.indexedDB !== "undefined";
}

async function getSql(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = initSqlJs({
      locateFile: (file: string) => {
        if (isBrowser()) {
          return `/wasm/${file}`;
        }
        // Node/test: resolve from node_modules
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const path = require("node:path") as typeof import("node:path");
        return path.join(process.cwd(), "node_modules", "sql.js", "dist", file);
      },
    });
  }
  return sqlPromise;
}

async function loadSnapshot(): Promise<Uint8Array | null> {
  if (!isBrowser()) return null;
  const { get } = await import("idb-keyval");
  const value: unknown = await get(DB_STORAGE_KEY);
  if (value instanceof Uint8Array) return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  return null;
}

async function saveSnapshot(data: Uint8Array): Promise<void> {
  if (!isBrowser()) return;
  const { set } = await import("idb-keyval");
  await set(DB_STORAGE_KEY, data);
}

function ensureSchema(db: Database): void {
  db.run(SCHEMA_SQL);
}

async function createDatabase(): Promise<Database> {
  const SQL = await getSql();
  const snapshot = await loadSnapshot();
  const db = snapshot ? new SQL.Database(snapshot) : new SQL.Database();
  ensureSchema(db);
  if (!snapshot && isBrowser()) {
    await saveSnapshot(db.export());
  }
  return db;
}

export async function getDb(): Promise<Database> {
  if (!dbPromise) {
    dbPromise = createDatabase();
  }
  return dbPromise;
}

export async function persistDb(): Promise<void> {
  if (!isBrowser()) return;
  const db = await getDb();
  const data = db.export();
  await saveSnapshot(data);
}

export async function exportBackupBytes(): Promise<Uint8Array> {
  const db = await getDb();
  return db.export();
}

export async function importBackupBytes(data: Uint8Array): Promise<void> {
  const SQL = await getSql();
  const nextDb = new SQL.Database(data);
  ensureSchema(nextDb);
  const existing = await getDb();
  existing.close();
  dbPromise = Promise.resolve(nextDb);
  await persistDb();
}

export async function closeDbForTests(): Promise<void> {
  if (dbPromise) {
    const db = await dbPromise;
    db.close();
  }
  dbPromise = null;
  sqlPromise = null;
}

export async function resetDbForTests(): Promise<Database> {
  await closeDbForTests();
  const SQL = await getSql();
  const db = new SQL.Database();
  ensureSchema(db);
  dbPromise = Promise.resolve(db);
  return db;
}
