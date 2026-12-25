// Tiny JSON-file store for the MVP. Swap for Postgres/Supabase in production
// (serverless hosts like Vercel have a read-only filesystem).
import { promises as fs } from "node:fs";
import path from "node:path";

const DB = path.join(process.cwd(), "data", "db.json");
const SEED = path.join(process.cwd(), "data", "seed.json");

// Storage backends:
//  - Redis (Upstash / Vercel KV REST) when KV_REST_API_URL + KV_REST_API_TOKEN are set (use on Vercel)
//  - local JSON file otherwise (development / VPS)
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = process.env.KV_KEY || "femrise:db";
const useKv = () => !!(KV_URL && KV_TOKEN);

async function kv(cmd) {
// No `cache` option: an explicit "no-store" forces dynamic rendering and breaks the cached (ISR) pages.
// Next 15 does not cache fetch by default, so every read still hits Redis.
  const res = await fetch(KV_URL, { method: "POST", headers: { Authorization: `Bearer ${KV_TOKEN}` }, body: JSON.stringify(cmd), signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`KV error ${res.status}`);
  return (await res.json()).result;
}
// Counts an attempt for `key` within `windowSec`; returns the running total.
const hits = new Map();
export async function countHit(key, windowSec) {
  if (useKv()) {
    const k = `${KEY}:rl:${key}`;
    const n = await kv(["INCR", k]);
    if (n === 1) await kv(["EXPIRE", k, windowSec]);
    return n;
  }
  const now = Date.now(), h = hits.get(key);
  if (!h || h.until < now) { hits.set(key, { n: 1, until: now + windowSec * 1000 }); return 1; }
  return ++h.n;
}
const seed = async () => fs.readFile(SEED, "utf8");

// Every write also keeps one snapshot per day (the day's latest), for 30 days.
const BACKUP_DAYS = 30;
async function writeRaw(db) {
  const json = JSON.stringify(db, null, 2);
  const day = new Date().toISOString().slice(0, 10);
  if (useKv()) {
    await kv(["SET", KEY, json]);
    await kv(["SET", `${KEY}:backup:${day}`, json, "EX", BACKUP_DAYS * 86400]).catch(() => {});
  } else {
    await fs.writeFile(DB, json);
    const dir = path.join(process.cwd(), "data", "backups");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, `${day}.json`), json);
    const old = (await fs.readdir(dir)).sort().slice(0, -BACKUP_DAYS);
    await Promise.all(old.map((f) => fs.unlink(path.join(dir, f))));
  }
}

/** Snapshot dates available, newest first. */
export async function listBackups() {
  if (useKv()) return ((await kv(["KEYS", `${KEY}:backup:*`])) || []).map((k) => k.split(":").pop()).sort().reverse();
  try { return (await fs.readdir(path.join(process.cwd(), "data", "backups"))).map((f) => f.replace(".json", "")).sort().reverse(); } catch { return []; }
}
export async function readBackup(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  if (useKv()) return kv(["GET", `${KEY}:backup:${day}`]);
  try { return await fs.readFile(path.join(process.cwd(), "data", "backups", `${day}.json`), "utf8"); } catch { return null; }
}

// Existing installations can still contain the original launch placeholders.
function parseDb(json) {
  const db = JSON.parse(json);
  const site = db.site;
  // Old placeholder / developer contact details are replaced with the club's own.
  const old = ["919000000000", "8639269529", "918639269529", "9390969461", "919390969461"];
  if (old.includes(site.whatsapp?.replace(/\D/g, ""))) site.whatsapp = "919391895036";
  if (old.includes(site.phone?.replace(/\D/g, ""))) site.phone = "+91 93918 95036";
  if (["hello@femrise.club", "nssitecraftsolution#gmail.com", "femrise.club@gmail.com"].includes(site.email)) site.email = "thefemriseclub@gmail.com";
  return db;
}

export async function readDb() {
  if (useKv()) {
    const v = await kv(["GET", KEY]);
    if (v) return parseDb(v);
    const s = await seed();
    await kv(["SET", KEY, s, "NX"]);
    return parseDb((await kv(["GET", KEY])) || s);
  }
  if (process.env.VERCEL) throw new Error("Set KV_REST_API_URL and KV_REST_API_TOKEN (Upstash Redis) to run on Vercel");
  try {
    return parseDb(await fs.readFile(DB, "utf8"));
  } catch {
    const s = await seed();
    await fs.writeFile(DB, s);
    return parseDb(s);
  }
}

let queue = Promise.resolve();
export function updateDb(fn) {
  queue = queue.then(async () => {
    const db = await readDb();
    const out = await fn(db);
    await writeRaw(db);
    return out;
  });
  return queue;
}

// Event times are Hyderabad time (IST, +05:30).
const at = (date, time) => new Date(`${date}T${time}:00+05:30`).getTime();
export const eventStart = (e) => at(e.date, e.start || "00:00");
export const eventEnd = (e) => at(e.date, e.end || "23:59");
/** Not finished yet (includes an event that is happening right now). */
export const isUpcoming = (e) => Date.now() < eventEnd(e);
/** Registration is open until the event starts. */
export const isOpen = (e) => Date.now() < eventStart(e);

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
