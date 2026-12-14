"use client";
import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { registerForEvent, confirmPayment } from "@/lib/actions";
import { inr } from "@/lib/format";
import { track } from "@/lib/track";

function loadRazorpay() {
  return new Promise((res) => {
    if (window.Razorpay) return res(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => res(true); s.onerror = () => res(false);
    document.body.appendChild(s);
  });
}

export default function RegisterForm({ eventId, price, title }) {
  const [state, action, pending] = useActionState(registerForEvent, null);
  const [paid, setPaid] = useState(null);

  useEffect(() => { if (state?.ok) track("registration_complete", { event: title, paid: false }); if (state?.pay) track("payment_started", { event: title }); }, [state, title]);
  useEffect(() => { if (paid?.ok) track("payment_success", { event: title }); else if (paid?.error) track("payment_failed", { event: title }); }, [paid, title]);
  useEffect(() => {
    const p = state?.pay;
    if (!p) return;
    loadRazorpay().then((ok) => {
      if (!ok) return setPaid({ error: "Payment window failed to load. Check your connection and try again." });
      new window.Razorpay({
        key: p.key, order_id: p.orderId, amount: p.amount, currency: "INR", name: "FemRise Club", description: p.title,
        prefill: { name: p.name, email: p.email, contact: p.phone }, theme: { color: "#7D1111" },
        handler: async (r) => setPaid(await confirmPayment({ regId: p.regId, orderId: r.razorpay_order_id, paymentId: r.razorpay_payment_id, signature: r.razorpay_signature })),
        modal: { ondismiss: () => setPaid({ error: "Payment was cancelled. Your spot isn't confirmed yet." }) },
      }).open();
    });
  }, [state]);

  if (state?.ok || paid?.ok)
    return (
      <div className="msg ok reg-done" role="status">
        <h3 style={{ marginBottom: 8 }}>You're in.</h3>
        <p style={{ margin: 0 }}>Your spot for {title} is confirmed{paid?.ok ? " and your payment was received" : ""}.</p>
        <p style={{ margin: "12px 0 0" }}>We've emailed your confirmation with the date, time and venue. The FemRise team will add you to the event WhatsApp group before the day.</p>
        {state?.pay?.regId && <p className="ref">Booking reference: {state.pay.regId.toUpperCase()}</p>}
        <p style={{ margin: "12px 0 0" }}><Link href="/events">Browse more events</Link></p>
      </div>
    );

  const err = state?.error || paid?.error;
  return (
    <form action={action} className="f">
      {err && <div className="msg err" role="alert">{err}</div>}
      <input type="hidden" name="eventId" value={eventId} />
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Full name *<input name="name" required autoComplete="name" /></label>
      <div className="two"><label>Email *<input name="email" type="email" required autoComplete="email" /></label><label>Phone (WhatsApp) *<input name="phone" type="tel" required autoComplete="tel" placeholder="+91" /></label></div>
      <div className="two"><label>Age<input name="age" type="number" min="12" max="90" inputMode="numeric" /></label>
        <label>Experience<select name="experience" defaultValue="Never played"><option>Never played</option><option>Played a little</option><option>Play regularly</option></select></label></div>
      <label>Anything we should know? (injuries, questions)<textarea name="notes" rows={3} /></label>
      <p className="form-note">We ask for your age, experience and notes only to plan the session and keep you safe. Only the FemRise team sees them.</p>
      <label className="check"><input type="checkbox" name="consent" required /> <span>I agree to the <Link href="/community#guidelines">community guidelines</Link> and <Link href="/policies">event policy</Link>.</span></label>
      <button className="btn" disabled={pending}>{pending ? "Reserving…" : price ? `Register and pay ${inr(price)}` : "Register"}</button>
    </form>
  );
}
