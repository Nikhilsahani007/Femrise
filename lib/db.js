// Tiny JSON-file store for the MVP. Swap for Postgres/Supabase in production
// (serverless hosts like Vercel have a read-only filesystem).
import { promises as fs } from "node:fs";
import path from "node:path";

const DB = path.join(process.cwd(), "data", "db.json");
const SEED = path.join(process.cwd(), "data", "seed.json");

export async function readDb() {
  try {
    return JSON.parse(await fs.readFile(DB, "utf8"));
  } catch {
    const seed = await fs.readFile(SEED, "utf8");
    await fs.writeFile(DB, seed);
    return JSON.parse(seed);
  }
}

let queue = Promise.resolve();
export function updateDb(fn) {
  queue = queue.then(async () => {
    const db = await readDb();
    const out = await fn(db);
    await fs.writeFile(DB, JSON.stringify(db, null, 2));
    return out;
  });
  return queue;
}

const today = () => new Date().toISOString().slice(0, 10);
export const isUpcoming = (e) => e.date >= today();

export async function getEvents({ all = false } = {}) {
  const db = await readDb();
  const list = all ? db.events : db.events.filter((e) => e.published);
  return list.sort((a, b) => a.date.localeCompare(b.date));
}

export function seatsTaken(db, id) {
  return db.registrations.filter((r) => r.eventId === id && r.status !== "failed").length;
}

export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "item";
