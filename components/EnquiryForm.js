"use client";
import { useActionState, useEffect } from "react";
import { track } from "@/lib/track";
import { submitEnquiry } from "@/lib/actions";
export default function EnquiryForm({ types = ["General", "Event question", "Collaboration", "Sponsorship", "Academy partnership"], defaultType = "General", showHandle }) {
  const [state, action, pending] = useActionState(submitEnquiry, null);
  useEffect(() => { if (state?.ok) track("enquiry_submitted", { type: defaultType }); }, [state]);
  if (state?.ok) return <div className="msg ok">Thank you. We've got your message and a real person from the team will reply within two working days.</div>;
  return (
    <form action={action} className="f">
      {state?.error && <div className="msg err" role="alert">{state.error}</div>}
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Type of enquiry<select name="type" defaultValue={defaultType}>{types.map((t) => <option key={t}>{t}</option>)}</select></label>
      <div className="two"><label>Your name *<input name="name" required autoComplete="name" /></label><label>Email *<input name="email" type="email" required autoComplete="email" /></label></div>
      <div className="two"><label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>{showHandle ? <label>Instagram / brand handle<input name="handle" placeholder="@" /></label> : <span />}</div>
      <label>Message *<textarea name="message" rows={5} required /></label>
      <div><button className="btn" disabled={pending}>{pending ? "Sending…" : "Send message"}</button></div>
    </form>
  );
}
