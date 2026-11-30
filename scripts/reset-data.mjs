import { copyFileSync, readFileSync } from "node:fs";
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
if (url && token) {
  const r = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(["SET", process.env.KV_KEY || "femrise:db", readFileSync("data/seed.json", "utf8")]) });
  console.log("Redis reset:", r.status);
} else {
  copyFileSync("data/seed.json", "data/db.json");
  console.log("data/db.json reset from seed.json");
}
