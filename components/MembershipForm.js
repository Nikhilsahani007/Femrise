"use client";
import { useActionState, useEffect } from "react";
import { track } from "@/lib/track";
import { submitMembership } from "@/lib/actions";
import Link from "next/link";

export default function MembershipForm() {
  const [state, action, pending] = useActionState(submitMembership, null);
  useEffect(() => { if (state?.ok) track("membership_submitted", {}); }, [state]);
  if (state?.ok) return <div className="msg ok" role="status">Thank you for joining the club! Your details have been received by the FemRise team.{state.emailAccepted && " A confirmation email is on its way."}</div>;
  return <form action={action} className="f">
    <p>Free community sign-up. No payment required.</p>
    {state?.error && <div className="msg err" role="alert">{state.error}</div>}
    <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <label>Full name *<input name="name" required maxLength={80} autoComplete="name" /></label>
    <div className="two">
      <label>Email address *<input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
      <label>Mobile / WhatsApp number *<input name="phone" type="tel" required maxLength={20} autoComplete="tel" /></label>
    </div>
    <label>Which sports would you like to try? (optional)<textarea name="interests" rows={3} maxLength={500} placeholder="Swimming, badminton, horse riding…" /></label>
    <label>Anything else you would like us to know? (optional)<textarea name="message" rows={3} maxLength={1000} /></label>
    <label style={{display:"flex",alignItems:"flex-start",gap:10}}><input style={{width:"auto",marginTop:4}} type="checkbox" name="whatsapp" value="yes" /> <span>I would like FemRise to contact me on WhatsApp about the community and upcoming events.</span></label>
    <label style={{display:"flex",alignItems:"flex-start",gap:10}}><input style={{width:"auto",marginTop:4}} type="checkbox" name="consent" value="yes" required /> <span>I agree to the <Link href="/community#guidelines">community guidelines</Link> and <Link href="/policies">privacy policy</Link>, and consent to FemRise using my details to process this request. *</span></label>
    <div><button className="btn" disabled={pending}>{pending ? "Submitting…" : "Join the Club"}</button></div>
  </form>;
}
