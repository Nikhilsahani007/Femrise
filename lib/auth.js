import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "node:crypto";

// In production the password must come from the environment; the dev fallback is public in the repo.
const prod = process.env.NODE_ENV === "production";
export const adminPassword = () => process.env.ADMIN_PASSWORD || (prod ? null : "femrise-admin");
// Without ADMIN_SECRET, sign sessions with a key derived from the password (never a public constant),
// so changing the password also signs everyone out.
const secret = () => process.env.ADMIN_SECRET || crypto.createHash("sha256").update("femrise-session:" + (adminPassword() || crypto.randomUUID())).digest("hex");
const sign = (v) => crypto.createHmac("sha256", secret()).update(v).digest("hex");

export function makeToken() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  return `${exp}.${sign(exp)}`;
}
export async function isAdmin() {
  const t = (await cookies()).get("fr_admin")?.value;
  if (!t) return false;
  const [exp, sig] = t.split(".");
  const good = sig && sig.length === 64 && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(exp)));
  return good && Number(exp) > Date.now();
}
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
