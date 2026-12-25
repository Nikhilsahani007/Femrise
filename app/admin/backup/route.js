import { isAdmin } from "@/lib/auth";
import { readDb, readBackup } from "@/lib/db";

// Admin-only: download today's data, or a dated snapshot with ?day=YYYY-MM-DD.
export async function GET(req) {
  if (!(await isAdmin())) return new Response("Not signed in", { status: 401 });
  const day = new URL(req.url).searchParams.get("day");
  const json = day ? await readBackup(day) : JSON.stringify(await readDb(), null, 2);
  if (!json) return new Response("No backup for that day", { status: 404 });
  const name = `femrise-backup-${day || new Date().toISOString().slice(0, 10)}.json`;
  return new Response(json, { headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });
}
