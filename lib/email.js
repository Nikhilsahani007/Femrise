import { log } from "./log";
const clubInbox = "thefemriseclub@gmail.com";

export async function sendEmail({ to, subject, html, replyTo = clubInbox, messageKey }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { ok: false, reason: "unconfigured" };
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": messageKey,
      },
      body: JSON.stringify({ from, to, reply_to: replyTo, subject, html }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) log("error", "email_rejected", { status: response.status, messageKey });
    return { ok: response.ok };
  } catch (err) {
    log("error", "email_unreachable", { messageKey, message: String(err?.message || err) });
    return { ok: false };
  }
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

export function membershipHtml(name) {
  return `<p>Hi ${esc(name)},</p><p>We received your FemRise membership application. If you have questions about joining a session in Hyderabad, reply to this email.</p><p>Driven by Sport. United by Women.<br>FemRise Club</p>`;
}

export function enquiryHtml(enquiry) {
  return `<p>${esc(enquiry.name)} sent a ${esc(enquiry.type)} enquiry.</p><p>${esc(enquiry.message)}</p><p>${esc(enquiry.email)}<br>${esc(enquiry.phone)}</p>`;
}
