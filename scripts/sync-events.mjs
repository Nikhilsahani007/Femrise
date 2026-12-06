// Replaces only `events` in the live Redis DB with those from data/seed.json.
// Registrations, enquiries, site content and sports are kept. A backup is written first.
// usage: node --env-file=.env.local scripts/sync-events.mjs
import { readFileSync, writeFileSync } from "node:fs";
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const key = process.env.KV_KEY || "femrise:db";
if (!url || !token) throw new Error("KV_REST_API_URL / KV_REST_API_TOKEN not set (run `vercel env pull .env.local`)");
const kv = async (cmd) => {
  const r = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(cmd) });
  if (!r.ok) throw new Error(`KV error ${r.status}`);
  return (await r.json()).result;
};
const raw = await kv(["GET", key]);
if (!raw) throw new Error(`${key} is empty; the site seeds it on first visit`);
const backup = `data/backup-${Date.now()}.json`;
writeFileSync(backup, raw);
const db = JSON.parse(raw);
const { events } = JSON.parse(readFileSync("data/seed.json", "utf8"));
console.log(`Backup: ${backup}\nReplacing ${db.events.length} events with ${events.length}: ${events.map((e) => e.title).join(", ")}`);
db.events = events;
await kv(["SET", key, JSON.stringify(db, null, 2)]);
console.log("Done. Registrations kept:", (db.registrations || []).length);
