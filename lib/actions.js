"use server";
import { currentInbox } from "./contact";
import { levels, membershipSports, participation } from "./membership";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { readDb, updateDb, seatsTaken, holdsSeat, isUpcoming, slugify } from "./db";
import { requireAdmin, makeToken, adminPassword } from "./auth";
import { sendEmail, confirmationHtml, membershipHtml, enquiryHtml } from "./email";
import { paymentsEnabled, createOrder, verifySignature } from "./payments";
import { fmtDate, fmtTime } from "./format";

const str = (fd, k, max = 500) => String(fd.get(k) ?? "").trim().slice(0, max);
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const phoneOk = (p) => /^[+\d][\d\s-]{7,15}$/.test(p);
const id = () => crypto.randomUUID().slice(0, 8);

/* ---------- Public ---------- */

async function confirmRegistration(regId, paymentId) {
  const result = await updateDb((db) => {
    const reg = db.registrations.find((r) => r.id === regId);
    if (paymentId) reg.paymentId = paymentId;
    if (!holdsSeat(reg.status)) return { error: "This booking is closed. Contact FemRise with your payment reference." };
    reg.status = "confirmed";
    return { reg: { ...reg }, event: db.events.find((e) => e.id === reg.eventId), site: db.site };
  });
  if (result.error) return result;
  const { reg, event, site } = result;
  const when = `${fmtDate(event.date)} · ${fmtTime(event.start)} – ${fmtTime(event.end)}`;
  await sendEmail({ to: reg.email, messageKey: "registration/" + reg.id, subject: `You're in: ${event.title}`, html: confirmationHtml({ name: reg.name, event, when, wa: site.whatsapp }) });
  revalidatePath("/admin/registrations");
  return { ok: true };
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

  const res = await updateDb((db) => {
    const ev = db.events.find((e) => e.id === eventId && e.published);
    if (!ev || !isUpcoming(ev) || ev.registrationLink) return { error: "This event is no longer available." };
    if (ev.price > 0 && !paymentsEnabled()) return { error: "Online payment is currently unavailable. Please contact FemRise to book." };
    if (seatsTaken(db, ev.id) >= ev.capacity) return { error: "Sorry, this event is full. Follow us on Instagram for the next one." };
    if (db.registrations.some((r) => r.eventId === ev.id && r.email === data.email && holdsSeat(r.status))) return { error: "You're already registered for this event." };
    const reg = { id: id(), eventId: ev.id, eventTitle: ev.title, amount: ev.price, status: "pending", createdAt: new Date().toISOString(), ...data };
    db.registrations.push(reg);
    return { reg, price: ev.price, title: ev.title };
  });
  if (res.error) return res;

  if (res.price > 0) {
    try {
      const order = await createOrder(res.price, res.reg.id);
      await updateDb((db) => { db.registrations.find((r) => r.id === res.reg.id).orderId = order.id; });
      return { pay: { key: process.env.RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount, regId: res.reg.id, name: data.name, email: data.email, phone: data.phone, title: res.title } };
    } catch {
      await updateDb((db) => { db.registrations.find((r) => r.id === res.reg.id).status = "failed"; });
      return { error: "We couldn't start the payment. Please try again or message us on WhatsApp." };
    }
  }
  return confirmRegistration(res.reg.id);
}

export async function confirmPayment({ regId, orderId, paymentId, signature }) {
  const db = await readDb();
  const reg = db.registrations.find((r) => r.id === regId);
  if (!reg || reg.orderId !== orderId || !verifySignature(orderId, paymentId, signature)) return { error: "Payment could not be verified. Please contact us." };
  return confirmRegistration(regId, paymentId);
}

export async function submitEnquiry(_prev, fd) {
  if (str(fd, "company")) return { ok: true };
  const e = {
    id: id(), type: str(fd, "type", 30) || "General", name: str(fd, "name", 80), email: str(fd, "email", 120),
    phone: str(fd, "phone", 20), handle: str(fd, "handle", 80), message: str(fd, "message", 2000),
    createdAt: new Date().toISOString(), read: false,
  };
  if (!e.name || !emailOk(e.email) || !e.message) return { error: "Please add your name, a valid email and a message." };
  await updateDb((db) => { db.enquiries.unshift(e); });
  await sendEmail({
    to: currentInbox(process.env.ADMIN_EMAIL),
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
  const values = {
    name: str(fd, "name", 80),
    age: str(fd, "age", 8),
    phone: str(fd, "phone", 20),
    email: str(fd, "email", 120).toLowerCase(),
    area: str(fd, "area", 100),
    participation: str(fd, "participation", 10),
    level: str(fd, "level", 40),
    reason: str(fd, "reason", 500),
    whatsapp: fd.get("whatsapp") === "yes",
    consent: fd.get("consent") === "yes",
  };
  const { name, age, phone, email, area, level, reason, whatsapp } = values;
  const invalid = error => ({ error });
  if (!name || !area || !reason) return invalid("Please enter your name, area and reason for joining.");
  if (!/^[1-9]\d{0,2}$/.test(age) || Number(age) > 120) return invalid("Enter your age in whole years.");
  if (!emailOk(email) || !/^\+?\d{8,15}$/.test(phone.replace(/[ ()-]/g, ""))) {
    return invalid("Enter a valid email address and WhatsApp number.");
  }
  if (!participation.includes(values.participation) || !levels.includes(level)) {
    return invalid("Select your previous sports experience and current level.");
  }
  if (fd.get("agreement") !== "Yes" || !values.consent) {
    return invalid("Please agree to the community guidelines and privacy policy to join.");
  }
  const sports = [...new Set(fd.getAll("sports"))];
  const membershipId = id();
  const createdAt = new Date().toISOString();
  const saved = await updateDb(db => {
    const options = membershipSports(db.sports);
    if (!sports.length || sports.some(sport => !options.includes(sport))) return false;
    const message = [
      "Age: " + age,
      "Hyderabad area: " + area,
      "Sports interests: " + sports.join(", "),
      "Participated before: " + values.participation,
      "Current level: " + level,
      "Reason for joining: " + reason,
      "Agrees to community guidelines: Yes",
      "Privacy consent: accepted",
      "WhatsApp updates: " + (whatsapp ? "Opted in" : "Not opted in"),
    ].join("\n");
    db.enquiries.unshift({
      ...values, id: membershipId, type: "Membership", sports, agreement: "Yes",
      message, consentAt: createdAt, createdAt, read: false,
    });
    return true;
  });
  if (!saved) return invalid("Select at least one currently available sport.");
  revalidatePath("/admin");
  const receipt = await sendEmail({ to: email, subject: "FemRise received your membership application", html: membershipHtml(name), messageKey: "membership/" + membershipId });
  revalidatePath("/admin/enquiries");
  return { ok: true, emailAccepted: receipt.ok };
}

/* ---------- Admin ---------- */

export async function login(_prev, fd) {
  const pw = String(fd.get("password") || "");
  const a = Buffer.from(pw), b = Buffer.from(adminPassword());
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return { error: "Wrong password." };
  (await cookies()).set("fr_admin", makeToken(), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 43200 });
  redirect("/admin");
}
export async function logout() {
  (await cookies()).delete("fr_admin");
  redirect("/admin/login");
}

async function saveUpload(file) {
  if (!file || typeof file === "string" || !file.size) return null;
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type) || file.size > 8e6) throw new Error("Images must be JPG/PNG/WebP under 8MB");
  const name = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}.${file.type.split("/")[1]}`;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    return (await put(`uploads/${name}`, file, { access: "public", contentType: file.type })).url;
  }
  if (process.env.VERCEL) throw new Error("Connect Vercel Blob (BLOB_READ_WRITE_TOKEN) to upload images");
  await fs.writeFile(path.join(process.cwd(), "public", "uploads", name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}

function refresh() {
  ["/", "/events", "/sports", "/gallery", "/admin", "/admin/events", "/admin/sports", "/about", "/community", "/contact", "/programs"].forEach((p) => revalidatePath(p));
  revalidatePath("/events/[slug]", "page");
  revalidatePath("/sports/[slug]", "page");
}

// Links are rendered as hrefs, so only allow http(s) to block javascript: URLs.
const httpUrl = (s) => (/^https?:\/\//i.test(s) ? s : "");

export async function saveEvent(fd) {
  await requireAdmin();
  const evId = str(fd, "id", 40);
  const uploads = [fd.get("cover"), ...fd.getAll("photos")];
  if (uploads.some(file => file?.size) && fd.get("photoApproval") !== "on") {
    throw new Error("Confirm approval for public use before uploading photos.");
  }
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
    if (ev.archived) fields.published = false;
    if (fields.capacity < seatsTaken(db, ev.id)) throw new Error("Capacity is below the current booking count.");
    Object.assign(ev, fields);
    if (cover) ev.image = cover;
    ev.gallery = [...(ev.gallery || []), ...photos];
  });
  refresh();
  redirect("/admin/events");
}

export async function archiveEvent(fd) {
  await requireAdmin();
  const evId = str(fd, "id", 40);
  await updateDb((db) => {
    const event = db.events.find(e => e.id === evId);
    if (!event || event.id === "swim-program") return;
    event.archived = fd.get("archive") === "yes";
    event.published = false;
  });
  refresh();
  redirect("/admin/events");
}

export async function movePhoto(fd) {
  await requireAdmin();
  await updateDb(db => {
    const event = db.events.find(e => e.id === fd.get("id"));
    const photos = event?.gallery || [];
    const index = photos.indexOf(fd.get("url"));
    const target = fd.get("direction") === "earlier" ? index - 1 : index + 1;
    if (index < 0 || target < 0 || target >= photos.length) return;
    [photos[index], photos[target]] = [photos[target], photos[index]];
  });
  refresh();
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
  const keys = ["heroTitle", "heroText", "intro", "mission", "vision", "story", "email", "phone", "whatsapp", "instagram", "city"];
  const hero = await saveUpload(fd.get("heroImage"));
  const about = await saveUpload(fd.get("aboutImage"));
  const founderPhotos = [];
  for (const i of [0, 1, 2]) founderPhotos.push(await saveUpload(fd.get(`f${i}photo`)));
  const programPhotos = [];
  for (let i = 0; i < 10 && fd.has(`p${i}present`); i++) programPhotos.push(await saveUpload(fd.get(`p${i}photo`)));
  await updateDb((db) => {
    keys.forEach((k) => { db.site[k] = str(fd, k, 3000); });
    const old = db.site.founders || [];
    db.site.founders = [0, 1, 2]
      .map((i) => ({ name: str(fd, `f${i}name`, 80), role: str(fd, `f${i}role`, 80), bio: str(fd, `f${i}bio`, 800), photo: founderPhotos[i] || old[i]?.photo }))
      .filter((f) => f.name)
      .map((f) => (f.photo ? f : { name: f.name, role: f.role, bio: f.bio }));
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
  const issue = await updateDb(db => {
    const r = db.registrations.find(x => x.id === rid);
    if (!r) return;
    if (!holdsSeat(r.status) && holdsSeat(status)) {
      const event = db.events.find(e => e.id === r.eventId);
      if (!event || event.archived || seatsTaken(db, event.id) >= event.capacity) return "capacity";
      if (db.registrations.some(x => x.id !== rid && x.eventId === r.eventId && x.email === r.email && holdsSeat(x.status))) return "duplicate";
    }
    r.status = status;
    if (status !== "confirmed") r.checkedIn = false;
  });
  if (issue) redirect("/admin/registrations?issue=" + issue);
  refresh();
  revalidatePath("/admin/registrations");
}

export async function markEnquiryRead(fd) {
  await requireAdmin();
  const eid = str(fd, "id", 20);
  await updateDb((db) => { const e = db.enquiries.find((x) => x.id === eid); if (e) e.read = !e.read; });
  revalidatePath("/admin/enquiries");
}


export async function setAttendance(fd) {
  await requireAdmin();
  await updateDb(db => {
    const r = db.registrations.find(x => x.id === fd.get("id"));
    if (r?.status === "confirmed") r.checkedIn = fd.get("attended") === "yes";
  });
  revalidatePath("/admin/registrations");
}

export async function addOrganizerBooking(fd) {
  await requireAdmin();
  const name = str(fd, "name", 80);
  const email = str(fd, "email", 120).toLowerCase();
  const phone = str(fd, "phone", 20);
  if (!name || !emailOk(email) || !phoneOk(phone)) redirect("/admin/registrations?issue=contact");
  const issue = await updateDb(db => {
    const event = db.events.find(e => e.id === fd.get("eventId") && e.published && isUpcoming(e));
    if (!event || seatsTaken(db, event.id) >= event.capacity) return "capacity";
    if (db.registrations.some(r => r.eventId === event.id && r.email === email && holdsSeat(r.status))) return "duplicate";
    db.registrations.push({
      id: id(), eventId: event.id, eventTitle: event.title, amount: event.price,
      status: "confirmed", name, email, phone, source: "organizer",
      offlinePaid: event.price > 0 && fd.get("collected") === "on", createdAt: new Date().toISOString()
    });
  });
  if (issue) redirect("/admin/registrations?issue=" + issue);
  refresh();
  redirect("/admin/registrations?event=" + encodeURIComponent(fd.get("eventId")));
}
