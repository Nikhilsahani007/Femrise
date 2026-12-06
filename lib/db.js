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
  const res = await fetch(KV_URL, { method: "POST", headers: { Authorization: `Bearer ${KV_TOKEN}` }, body: JSON.stringify(cmd), cache: "no-store" });
  if (!res.ok) throw new Error(`KV error ${res.status}`);
  return (await res.json()).result;
}
const seed = async () => fs.readFile(SEED, "utf8");

async function writeRaw(db) {
  const json = JSON.stringify(db, null, 2);
  if (useKv()) await kv(["SET", KEY, json]);
  else await fs.writeFile(DB, json);
}

// Existing installations can still contain the original launch placeholders.
function parseDb(json) {
  const db = JSON.parse(json);
  const site = db.site;
  if (["919000000000", "8639269529", "918639269529", "9390969461"].includes(site.whatsapp?.replace(/\D/g, ""))) site.whatsapp = "919390969461";
  if (["919000000000", "8639269529", "918639269529"].includes(site.phone?.replace(/\D/g, ""))) site.phone = "+91 93909 69461";
  if (["hello@femrise.club", "nssitecraftsolution#gmail.com"].includes(site.email)) site.email = "femrise.club@gmail.com";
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
