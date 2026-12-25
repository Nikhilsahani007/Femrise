// Structured (JSON) logs: one line per event, searchable in Vercel's log view.
export function log(level, event, data = {}) {
  const line = JSON.stringify({ t: new Date().toISOString(), level, event, ...data });
  (level === "error" ? console.error : level === "warn" ? console.warn : console.log)(line);
}
