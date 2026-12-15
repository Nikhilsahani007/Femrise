"use client";
import { useActionState, useEffect } from "react";
import { track } from "@/lib/track";
import { submitMembership } from "@/lib/actions";
import Link from "next/link";

export const playedOptions = ["Yes, I play regularly", "Yes, occasionally", "I used to, but not recently", "No, never"];
export const levelOptions = ["Complete beginner", "Somewhat active", "Fairly fit and active", "Advanced / competitive"];
const radio = { display: "flex", alignItems: "center", gap: 10, fontWeight: 400 };
const box = { width: "auto", margin: 0 };

export default function MembershipForm({ sports = [] }) {
  const [state, action, pending] = useActionState(submitMembership, null);
  useEffect(() => { if (state?.ok) track("membership_submitted", {}); }, [state]);
  if (state?.ok) return <div className="msg ok" role="status">Welcome to FemRise! 🤍 Your details have been received, and the team will be in touch on WhatsApp.{state.emailAccepted && " A confirmation email is on its way."}</div>;
  const v = state?.values || {};
  return <form action={action} className="f">
    <p>Free community sign-up. No payment required. All questions are required.</p>
    {state?.error && <div className="msg err" role="alert">{state.error}</div>}
    <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="two">
      <label>Full name *<input name="name" required maxLength={80} autoComplete="name" defaultValue={v.name} /></label>
      <label>Age *<input name="age" type="number" required min={16} max={80} inputMode="numeric" defaultValue={v.age} /></label>
    </div>
    <div className="two">
      <label>WhatsApp number *<input name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="+91" defaultValue={v.phone} /></label>
      <label>Email address *<input name="email" type="email" required maxLength={120} autoComplete="email" defaultValue={v.email} /></label>
    </div>
    <label>Which area of Hyderabad do you live in? *<input name="area" required maxLength={80} placeholder="e.g. Gachibowli" defaultValue={v.area} /></label>
    <fieldset className="choices"><legend>Which sports are you interested in? *</legend>
      {[...sports, "Other"].map((s) => <label key={s} style={radio}><input style={box} type="checkbox" name="sports" value={s} defaultChecked={v.sports?.includes(s)} /> {s}</label>)}
    </fieldset>
    <fieldset className="choices"><legend>Have you participated in sports before? *</legend>
      {playedOptions.map((o) => <label key={o} style={radio}><input style={box} type="radio" name="played" value={o} required defaultChecked={v.played === o} /> {o}</label>)}
    </fieldset>
    <fieldset className="choices"><legend>What is your current fitness / sports level? *</legend>
      {levelOptions.map((o) => <label key={o} style={radio}><input style={box} type="radio" name="level" value={o} required defaultChecked={v.level === o} /> {o}</label>)}
    </fieldset>
    <label>Why would you like to join FemRise? *<textarea name="reason" rows={3} required maxLength={600} defaultValue={v.reason} /></label>
    <fieldset className="choices"><legend>Do you agree to follow the <Link href="/community#guidelines">FemRise community guidelines</Link>? *</legend>
      <label style={radio}><input style={box} type="radio" name="guidelines" value="yes" required defaultChecked={v.guidelines === "yes"} /> Yes, I agree</label>
      <label style={radio}><input style={box} type="radio" name="guidelines" value="no" defaultChecked={v.guidelines === "no"} /> No</label>
    </fieldset>
    <p className="form-note">By joining you agree to our <Link href="/policies">privacy policy</Link>. Your details are seen only by the FemRise team and used to welcome you to the community.</p>
    <div><button className="btn" disabled={pending}>{pending ? "Submitting…" : "Join the Club"}</button></div>
  </form>;
}
