import { promises as fs } from "fs";
import path from "path";
import type { UserRecord, SavedResult, AnalysisResult } from "./types";

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), ".data");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readFile<T>(name: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, `${name}.json`), "utf8");
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

async function writeFile(name: string, data: unknown) {
  await ensureDir();
  const p = path.join(DATA_DIR, `${name}.json`);
  const tmp = `${p}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2));
  await fs.rename(tmp, p);
}

// simple per-collection mutex to avoid clobbering on concurrent writes
const locks: Record<string, Promise<unknown>> = {};
function withLock<T>(name: string, fn: () => Promise<T>): Promise<T> {
  const prev = locks[name] ?? Promise.resolve();
  const next = prev.then(fn, fn);
  locks[name] = next.catch(() => {});
  return next;
}

/* ───────── Users ───────── */
export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const users = await readFile<UserRecord>("users");
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}
export async function findUserById(id: string): Promise<UserRecord | null> {
  const users = await readFile<UserRecord>("users");
  return users.find((u) => u.id === id) ?? null;
}
export async function createUser(u: UserRecord): Promise<UserRecord> {
  return withLock("users", async () => {
    const users = await readFile<UserRecord>("users");
    users.push(u);
    await writeFile("users", users);
    return u;
  });
}
export async function updateUser(id: string, patch: Partial<UserRecord>): Promise<void> {
  await withLock("users", async () => {
    const users = await readFile<UserRecord>("users");
    const i = users.findIndex((u) => u.id === id);
    if (i >= 0) {
      users[i] = { ...users[i], ...patch };
      await writeFile("users", users);
    }
  });
}

export async function currentMonthKey(): Promise<string> {
  return new Date().toISOString().slice(0, 7); // YYYY-MM
}

export async function incrementUsage(userId: string): Promise<number> {
  return withLock("users", async () => {
    const users = await readFile<UserRecord>("users");
    const i = users.findIndex((u) => u.id === userId);
    if (i < 0) return 0;
    const month = await currentMonthKey();
    const u = users[i];
    if (u.usageMonth !== month) {
      u.usageMonth = month;
      u.analysesUsed = 0;
    }
    u.analysesUsed = (u.analysesUsed ?? 0) + 1;
    users[i] = u;
    await writeFile("users", users);
    return u.analysesUsed;
  });
}

/* ───────── Results (public shareable + private history) ───────── */
export async function saveResult(rec: SavedResult): Promise<void> {
  await withLock("results", async () => {
    const all = await readFile<SavedResult>("results");
    const i = all.findIndex((r) => r.id === rec.id);
    if (i >= 0) all[i] = rec;
    else all.push(rec);
    await writeFile("results", all);
  });
}

export async function getResultBySlug(slug: string): Promise<SavedResult | null> {
  const all = await readFile<SavedResult>("results");
  return all.find((r) => r.analysis.shareSlug === slug) ?? null;
}

export async function getResultById(id: string): Promise<SavedResult | null> {
  const all = await readFile<SavedResult>("results");
  return all.find((r) => r.id === id) ?? null;
}

export async function listResultsByUser(userId: string, limit = 50): Promise<SavedResult[]> {
  const all = await readFile<SavedResult>("results");
  return all
    .filter((r) => r.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export async function recentPublic(limit = 20): Promise<SavedResult[]> {
  const all = await readFile<SavedResult>("results");
  return all
    .filter((r) => r.userId) // only logged-in shares show on leaderboard
    .sort((a, b) => Number(b.analysis.score) - Number(a.analysis.score))
    .slice(0, limit);
}
