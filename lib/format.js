export const programId = (title = "") => (/swim/i.test(title) ? "swimming" : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
export const inr = (n) => (Number(n) ? "₹" + Number(n).toLocaleString("en-IN") : "Free");
export function fmtDate(iso, opts = { weekday: "short", day: "numeric", month: "short" }) {
  if (!iso) return "Date TBC";
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", opts);
}
export function fmtTime(t) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`;
}
export const day = (iso) => iso.slice(8, 10);
export const mon = (iso) => fmtDate(iso, { month: "short" }).toUpperCase();
