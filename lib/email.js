// Sends via Resend when RESEND_API_KEY is set; otherwise logs (demo mode).
export async function sendEmail({ to, subject, html }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`[email:demo] to=${to} subject="${subject}"`);
    return { demo: true };
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.EMAIL_FROM || "FemRise Club <hello@femrise.club>", to, subject, html }),
  });
  if (!res.ok) console.error("[email] failed", res.status, await res.text());
  return { ok: res.ok };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export function confirmationHtml({ name, event, when, wa }) {
  return `<div style="font-family:Georgia,serif;background:#FFFDF4;padding:32px;color:#0B0B0B">
  <h1 style="color:#7D1111;font-weight:400">You're in, ${esc(name)}.</h1>
  <p>Your spot for <b>${esc(event.title)}</b> is confirmed.</p>
  <p>${esc(when)}<br>${esc(event.venue)}</p>
  <p>We'll add you to the event WhatsApp group a few days before. Questions? Message us on WhatsApp: +${esc(wa)}</p>
  <p style="color:#7D1111">Driven by sport. United by women.<br>FemRise Club</p></div>`;
}
