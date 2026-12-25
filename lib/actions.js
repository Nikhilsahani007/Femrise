"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { readDb, updateDb, seatsTaken, slugify, isOpen, countHit } from "./db";
import { requireAdmin, makeToken, adminPassword } from "./auth";
import { sendEmail, confirmationHtml, membershipHtml, enquiryHtml } from "./email";
import { paymentsEnabled, createOrder, verifySignature } from "./payments";
import { fmtDate, fmtTime } from "./format";
import { log } from "./log";

// Rate limit for public forms, per visitor address.
async function tooMany(form, max, windowSec) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  const key = `${form}:` + crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);
  try { return (await countHit(key, windowSec)) > max; } catch { return false; }
}
const slowDown = { error: "Too many attempts from your connection. Please wait a few minutes and try again." };

const str = (fd, k, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const phoneOk = (p) => /^[+\d][\d\s-]{7,15}$/.test(p);
const id = () => crypto.randomUUID().slice(0, 8);

/* ---------- Public ---------- */

async function confirmRegistration(regId) {
  const { reg, event, site } = await updateDb((db) => {
    const reg = db.registrations.find((r) => r.id === regId);
    reg.status = "confirmed";
    return { reg: { ...reg }, event: db.events.find((e) => e.id === reg.eventId), site: db.site };
  });
  const when = `${fmtDate(event.date)} · ${fmtTime(event.start)} – ${fmtTime(event.end)}`;
  revalidatePath("/", "layout");
  await sendEmail({ to: reg.email, messageKey: "registration/" + reg.id, subject: `You're in: ${event.title}`, html: confirmationHtml({ name: reg.name, event, when, wa: site.whatsapp }) });
  revalidatePath("/admin/registrations");
}

export async function registerForEvent(_prev, fd) {
  const eventId = str(fd, "eventId", 40);
  const data = {
    name: str(fd, "name", 80), email: str(fd, "email", 120).toLowerCase(), phone: str(fd, "phone", 20),
    age: str(fd, "age", 3), experience: str(fd, "experience", 30), notes: str(fd, "notes", 500),
  };
  if (str(fd, "company")) return { ok: true }; // honeypot
  if (!data.name || !emailOk(data.email) || !phoneOk(data.phone)) return { error: "Please enter your name, a valid email and phone number." };
  if (fd.get("consent") !== "on") return { error: "Please accept the community guidelines and event policy." };
  if (await tooMany("register", 5, 600)) return slowDown;

  const res = await updateDb((db) => {
    const ev = db.events.find((e) => e.id === eventId && e.published);
    if (!ev) return { error: "This event is no longer available." };
    if (!isOpen(ev)) return { error: "Registration for this event has closed." };
    if (ev.price > 0 && !paymentsEnabled()) return { error: "Online payment is currently unavailable. Please contact FemRise to book." };
    if (seatsTaken(db, ev.id) >= ev.capacity) return { error: "Sorry, this event is full. Follow us on Instagram for the next one." };
    if (db.registrations.some((r) => r.eventId === ev.id && r.email === data.email && r.status === "confirmed")) return { error: "You're already registered for this event." };
    // A double tap or retry reuses the same pending booking instead of holding a second seat.
    const recent = Date.now() - 30 * 60 * 1000;
    const pending = db.registrations.find((r) => r.eventId === ev.id && r.email === data.email && r.status === "pending" && Date.parse(r.createdAt) > recent);
    if (pending) { Object.assign(pending, data); return { reg: { ...pending }, price: ev.price, title: ev.title }; }
    const reg = { id: id(), eventId: ev.id, eventTitle: ev.title, amount: ev.price, status: "pending", createdAt: new Date().toISOString(), ...data };
    db.registrations.push(reg);
    return { reg, price: ev.price, title: ev.title };
  });
  if (res.error) return res;

  if (res.price > 0) {
    try {
      // Reuse the Razorpay order already created for this booking, so it can only be paid once.
      if (res.reg.orderId) return { pay: { key: process.env.RAZORPAY_KEY_ID, orderId: res.reg.orderId, amount: res.price * 100, regId: res.reg.id, name: data.name, email: data.email, phone: data.phone, title: res.title } };
      const order = await createOrder(res.price, res.reg.id);
      await updateDb((db) => { db.registrations.find((r) => r.id === res.reg.id).orderId = order.id; });
      return { pay: { key: process.env.RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount, regId: res.reg.id, name: data.name, email: data.email, phone: data.phone, title: res.title } };
    } catch (err) {
      log("error", "payment_order_failed", { regId: res.reg.id, message: String(err?.message || err) });
      await updateDb((db) => { db.registrations.find((r) => r.id === res.reg.id).status = "failed"; });
      return { error: "We couldn't start the payment. Please try again or message us on WhatsApp." };
    }
  }
  await confirmRegistration(res.reg.id);
  return { ok: true };
}

export async function confirmPayment({ regId, orderId, paymentId, signature }) {
  const db = await readDb();
  const reg = db.registrations.find((r) => r.id === regId);
  if (!reg || reg.orderId !== orderId || !verifySignature(orderId, paymentId, signature)) {
    log("warn", "payment_verify_failed", { regId, orderId });
    return { error: "Payment could not be verified. Please contact us." };
  }
  if (reg.status === "confirmed") return { ok: true }; // already confirmed: a repeat callback changes nothing
  await updateDb((d) => { d.registrations.find((r) => r.id === regId).paymentId = paymentId; });
  await confirmRegistration(regId);
  return { ok: true };
}

export async function submitEnquiry(_prev, fd) {
  if (str(fd, "company")) return { ok: true };
  if (await tooMany("enquiry", 5, 600)) return slowDown;
  const e = {
    id: id(), type: str(fd, "type", 30) || "General", name: str(fd, "name", 80), email: str(fd, "email", 120),
    phone: str(fd, "phone", 20), handle: str(fd, "handle", 80), message: str(fd, "message", 2000),
    createdAt: new Date().toISOString(), read: false,
  };
  if (!e.name || !emailOk(e.email) || !e.message) return { error: "Please add your name, a valid email and a message." };
  await updateDb((db) => { db.enquiries.unshift(e); });
  await sendEmail({
    to: process.env.ADMIN_EMAIL || "thefemriseclub@gmail.com",
    replyTo: e.email,
    messageKey: "enquiry/" + e.id,
    subject: `New ${e.type} enquiry from ${e.name}`,
    html: enquiryHtml(e),
  });
  revalidatePath("/admin");
  return { ok: true };
}

export async function submitMembership(_prev, fd) {
  if (str(fd, "company")) return { ok: true };
  const v = {
    name: str(fd, "name", 80), age: str(fd, "age", 3), phone: str(fd, "phone", 20), email: str(fd, "email", 120).toLowerCase(),
    area: str(fd, "area", 80), sports: fd.getAll("sports").map((x) => String(x).slice(0, 40)).slice(0, 12),
    played: str(fd, "played", 60), level: str(fd, "level", 60), reason: str(fd, "reason", 600), guidelines: str(fd, "guidelines", 3),
  };
  const back = (error) => ({ error, values: v });
  if (await tooMany("membership", 5, 600)) return back(slowDown.error);
  const age = Number(v.age);
  if (!v.name || !emailOk(v.email) || !phoneOk(v.phone)) return back("Please enter your name, a valid email and WhatsApp number.");
  if (!(age >= 16 && age <= 80)) return back("Please enter your age (16 or over).");
  if (!v.area) return back("Please tell us which area of Hyderabad you live in.");
  if (!v.sports.length) return back("Please pick at least one sport you're interested in.");
  if (!v.played || !v.level) return back("Please answer the sports experience and fitness level questions.");
  if (!v.reason) return back("Please tell us why you'd like to join FemRise.");
  if (v.guidelines !== "yes") return back("Joining FemRise requires agreeing to the community guidelines.");
  const message = [
    "Community membership application",
    "Age: " + v.age, "Area: " + v.area, "Sports interested in: " + v.sports.join(", "),
    "Played sports before: " + v.played, "Fitness / sports level: " + v.level,
    "Why join: " + v.reason, "Agreed to community guidelines: Yes",
  ].join("\n");
  const membershipId = id();
  const now = new Date().toISOString();
  await updateDb((db) => { db.enquiries.unshift({ id: membershipId, type: "Membership", name: v.name, email: v.email, phone: v.phone, age: v.age, area: v.area, sports: v.sports, played: v.played, level: v.level, reason: v.reason, message, whatsapp: true, consentAt: now, createdAt: now, read: false }); });
  revalidatePath("/admin");
  const receipt = await sendEmail({ to: v.email, subject: "Welcome to FemRise 🤍", html: membershipHtml(v.name), messageKey: "membership/" + membershipId });
  revalidatePath("/admin/enquiries");
  return { ok: true, emailAccepted: receipt.ok };
}

/* ---------- Admin ---------- */

export async function login(_prev, fd) {
  const expected = adminPassword();
  if (!expected) return { error: "Admin login isn't set up yet. Add ADMIN_PASSWORD in the hosting settings." };
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  // At most 8 tries per 15 minutes per address (30 overall); checked before the password so a lockout holds.
  const key = "login:" + crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);
  const [mine, all] = await Promise.all([countHit(key, 900), countHit("login:all", 900)]);
  if (mine > 8 || all > 30) return { error: "Too many attempts. Please wait 15 minutes and try again." };
  const pw = String(fd.get("password") || "");
  const a = Buffer.from(pw), b = Buffer.from(expected);
  if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
    (await cookies()).set("fr_admin", makeToken(), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 43200 });
    redirect("/admin");
  }
  return { error: "Wrong password." };
}
export async function logout() {
  (await cookies()).delete("fr_admin");
  redirect("/admin/login");
}

async function saveUpload(file) {
  if (!file || typeof file === "string" || !file.size) return null;
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type) || file.size > 8e6) throw new Error("Images must be JPG/PNG/WebP under 8MB");
  // Every upload is resized (max 2000px) and stored as WebP, so pages stay light.
  let body = Buffer.from(await file.arrayBuffer()), ext = file.type.split("/")[1], type = file.type;
  try {
    const sharp = (await import("sharp")).default;
    body = await sharp(body).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
    ext = "webp"; type = "image/webp";
  } catch (err) { log("warn", "image_convert_failed", { message: String(err?.message || err) }); }
  const name = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}.${ext}`;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    return (await put(`uploads/${name}`, body, { access: "public", contentType: type })).url;
  }
  if (process.env.VERCEL) throw new Error("Connect Vercel Blob (BLOB_READ_WRITE_TOKEN) to upload images");
  await fs.writeFile(path.join(process.cwd(), "public", "uploads", name), body);
  return `/uploads/${name}`;
}

function refresh() {
  revalidatePath("/", "layout");
  ["/", "/events", "/sports", "/gallery", "/admin", "/admin/events", "/admin/sports", "/about", "/community", "/contact", "/programs"].forEach((p) => revalidatePath(p));
  revalidatePath("/events/[slug]", "page");
  revalidatePath("/sports/[slug]", "page");
}

// Links are rendered as hrefs, so only allow http(s) to block javascript: URLs.
const httpUrl = (s) => (/^https?:\/\//i.test(s) ? s : "");

export async function saveEvent(fd) {
  await requireAdmin();
  const evId = str(fd, "id", 40);
  const cover = await saveUpload(fd.get("cover"));
  const photos = [];
  for (const f of fd.getAll("photos")) { const u = await saveUpload(f); if (u) photos.push(u); }
  const fields = {
    title: str(fd, "title", 120), sport: str(fd, "sport", 40), date: str(fd, "date", 10), start: str(fd, "start", 5), end: str(fd, "end", 5),
    venue: str(fd, "venue", 160), price: Number(str(fd, "price", 7)) || 0, capacity: Number(str(fd, "capacity", 5)) || 20,
    venueLink: httpUrl(str(fd, "venueLink", 300)), priceNote: str(fd, "priceNote", 80),
    inclusions: str(fd, "inclusions", 2000).split("\n").map((s) => s.trim()).filter(Boolean),
    description: str(fd, "description", 8000), recap: str(fd, "recap", 2000), registrationLink: httpUrl(str(fd, "registrationLink", 300)),
    published: fd.get("published") === "on",
  };
  if (!fields.title || (!fields.date && evId !== "swim-program")) throw new Error("Title and date are required");
  if (evId === "swim-program") fields.published = false;
  await updateDb((db) => {
    let ev = db.events.find((e) => e.id === evId);
    if (!ev) {
      let slug = slugify(fields.title);
      while (db.events.some((e) => e.slug === slug)) slug += "-" + id().slice(0, 3);
      ev = { id: id(), slug, gallery: [] };
      db.events.push(ev);
    }
    Object.assign(ev, fields);
    if (cover) ev.image = cover;
    ev.gallery = [...(ev.gallery || []), ...photos];
  });
  refresh();
  redirect("/admin/events");
}

export async function deleteEvent(fd) {
  await requireAdmin();
  const evId = str(fd, "id", 40);
  await updateDb((db) => { db.events = db.events.filter((e) => e.id !== evId); });
  refresh();
  redirect("/admin/events");
}

export async function removePhoto(fd) {
  await requireAdmin();
  const evId = str(fd, "id", 40), url = str(fd, "url", 300);
  await updateDb((db) => { const ev = db.events.find((e) => e.id === evId); if (ev) ev.gallery = ev.gallery.filter((g) => g !== url); });
  refresh();
}

export async function saveSport(fd) {
  await requireAdmin();
  const slug = str(fd, "slug", 60);
  const image = await saveUpload(fd.get("image"));
  const fields = { name: str(fd, "name", 60), blurb: str(fd, "blurb", 600), pose: str(fd, "pose", 10) || "run", active: fd.get("active") === "on" };
  if (!fields.name) throw new Error("Name required");
  await updateDb((db) => {
    let s = db.sports.find((x) => x.slug === slug);
    if (!s) { s = { slug: slugify(fields.name) }; db.sports.push(s); }
    Object.assign(s, fields);
    if (image) s.image = image;
  });
  refresh();
  redirect("/admin/sports");
}

export async function deleteSport(fd) {
  await requireAdmin();
  const slug = str(fd, "slug", 60);
  await updateDb((db) => { db.sports = db.sports.filter((s) => s.slug !== slug); });
  refresh();
  redirect("/admin/sports");
}

export async function saveSite(fd) {
  await requireAdmin();
  const keys = ["heroTitle", "heroText", "intro", "mission", "vision", "story", "email", "phone", "whatsapp", "instagram", "city", "memberCount"];
  const hero = await saveUpload(fd.get("heroImage"));
  const about = await saveUpload(fd.get("aboutImage"));
  const founderPhotos = [];
  for (const i of [0, 1, 2]) founderPhotos.push(await saveUpload(fd.get(`f${i}photo`)));
  const quotePhotos = [];
  for (const i of [0, 1, 2]) quotePhotos.push(await saveUpload(fd.get(`t${i}photo`)));
  const programPhotos = [];
  for (let i = 0; i < 10 && fd.has(`p${i}present`); i++) programPhotos.push(await saveUpload(fd.get(`p${i}photo`)));
  await updateDb((db) => {
    keys.forEach((k) => { db.site[k] = str(fd, k, 3000); });
    const old = db.site.founders || [];
    db.site.founders = [0, 1, 2]
      .map((i) => ({ name: str(fd, `f${i}name`, 80), role: str(fd, `f${i}role`, 80), bio: str(fd, `f${i}bio`, 800), photo: founderPhotos[i] || old[i]?.photo }))
      .filter((f) => f.name)
      .map((f) => (f.photo ? f : { name: f.name, role: f.role, bio: f.bio }));
    const oldT = db.site.testimonials || [];
    db.site.testimonials = [0, 1, 2]
      .map((i) => ({ quote: str(fd, `t${i}quote`, 400), name: str(fd, `t${i}name`, 60), detail: str(fd, `t${i}detail`, 80), photo: quotePhotos[i] || oldT[i]?.photo }))
      .filter((t) => t.quote && t.name)
      .map((t) => (t.photo ? t : { quote: t.quote, name: t.name, detail: t.detail }));
    if (hero) db.site.campaignImage = hero;
    if (about) db.site.aboutImage = about;
    programPhotos.forEach((u, i) => {
      const pr = db.programs?.[i];
      if (!pr) return;
      const title = str(fd, `p${i}title`, 120);
      if (title) pr.title = title;
      if (fd.has(`p${i}status`)) pr.status = str(fd, `p${i}status`, 40);
      if (fd.has(`p${i}text`)) pr.text = str(fd, `p${i}text`, 1000);
      if (u) pr.image = u;
    });
  });
  refresh();
  redirect("/admin/content?saved=1");
}

export async function setRegistrationStatus(fd) {
  await requireAdmin();
  const rid = str(fd, "id", 20), status = str(fd, "status", 20);
  if (!["pending", "confirmed", "cancelled", "failed"].includes(status)) return;
  await updateDb((db) => { const r = db.registrations.find((x) => x.id === rid); if (r) r.status = status; });
  revalidatePath("/admin/registrations");
}

export async function markEnquiryRead(fd) {
  await requireAdmin();
  const eid = str(fd, "id", 20);
  await updateDb((db) => { const e = db.enquiries.find((x) => x.id === eid); if (e) e.read = !e.read; });
  revalidatePath("/admin/enquiries");
}
