// Tiny JSON-file store for the MVP. Swap for Postgres/Supabase in production
// (serverless hosts like Vercel have a read-only filesystem).
import { promises as fs } from "node:fs";
import path from "node:path";
import { currentInbox } from "./contact";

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
  const reply = await res.json();
  if (reply.error) throw new Error("Redis could not complete the storage operation");
  return reply.result;
}
const seed = async () => fs.readFile(SEED, "utf8");

// Existing installations can still contain the original launch placeholders.
function parseDb(json) {
  const db = JSON.parse(json);
  const site = db.site;
  if (["919000000000", "8639269529", "918639269529", "9390969461", "919390969461", "9391895036"].includes(site.whatsapp?.replace(/\D/g, ""))) site.whatsapp = "919391895036";
  if (["919000000000", "8639269529", "918639269529"].includes(site.phone?.replace(/\D/g, ""))) site.phone = "+91 93909 69461";
  if (site.email) site.email = currentInbox(site.email);
  return db;
}

async function readRaw() {
  if (useKv()) {
    const v = await kv(["GET", KEY]);
    if (v !== null) return v;
    const s = await seed();
    await kv(["SET", KEY, s, "NX"]);
    return await kv(["GET", KEY]);
  }
  if (process.env.VERCEL) throw new Error("Set KV_REST_API_URL and KV_REST_API_TOKEN (Upstash Redis) to run on Vercel");
  try {
    return await fs.readFile(DB, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    const s = await seed();
    try { await fs.writeFile(DB, s, { flag: "wx" }); }
    catch (error) { if (error.code !== "EEXIST") throw error; }
    return fs.readFile(DB, "utf8");
  }
}

export async function readDb() {
  return parseDb(await readRaw());
}

// Redis may be shared by several serverless instances. Retry against the latest
// snapshot when another request commits first. Callbacks only mutate the snapshot.
const compareAndSet = "if redis.call('GET', KEYS[1]) == ARGV[1] then redis.call('SET', KEYS[1], ARGV[2]); return 1 end return 0";
let queue = Promise.resolve();
export function updateDb(fn) {
  const operation = queue.then(async () => {
    for (let attempt = 0; attempt < 12; attempt++) {
      const original = await readRaw();
      const db = parseDb(original);
      const result = await fn(db);
      const json = JSON.stringify(db);
      if (useKv()) {
        if (await kv(["EVAL", compareAndSet, 1, KEY, original, json])) return result;
      } else {
        const temp = DB + "." + process.pid + ".tmp";
        await fs.writeFile(temp, json);
        await fs.rename(temp, DB);
        return result;
      }
    }
    throw new Error("Another organizer is updating the club. Please retry.");
  });
  queue = operation.catch(() => {});
  return operation;
}

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
export const isUpcoming = (e) => e.date >= today();

export async function getEvents({ all = false } = {}) {
  const db = await readDb();
  const list = all ? db.events : db.events.filter((e) => e.published);
  return list.sort((a, b) => a.date.localeCompare(b.date));
}

export const holdsSeat = (status) => status === "pending" || status === "confirmed";

export function seatsTaken(db, id) {
  return db.registrations.filter((r) => r.eventId === id && holdsSeat(r.status)).length;
}

export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "item";
