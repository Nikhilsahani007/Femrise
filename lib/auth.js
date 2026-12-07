import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "node:crypto";

function adminSetting(key, devDefault) {
  if (process.env[key]) return process.env[key];
  if (process.env.NODE_ENV === "production") throw new Error("Admin credentials must be configured on this deployment.");
  return devDefault;
}
const secret = () => adminSetting("ADMIN_SECRET", "dev-secret-change-me");
export const adminPassword = () => adminSetting("ADMIN_PASSWORD", "femrise-admin");
const sign = (v) => crypto.createHmac("sha256", secret()).update(v).digest("hex");

export function makeToken() {
  const exp = String(Date.now() + 1000 * 60 * 60 * 12);
  return `${exp}.${sign(exp)}`;
}
export async function isAdmin() {
  const t = (await cookies()).get("fr_admin")?.value;
  if (!t) return false;
  const [exp, sig] = t.split(".");
  const good = sig && /^[a-f0-9]{64}$/.test(sig) && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(exp)));
  return good && Number(exp) > Date.now();
}
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
