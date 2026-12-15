"use client";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { submitMembership } from "@/lib/actions";
import { levels, participation } from "@/lib/membership";

export default function MembershipForm({ sports }) {
  const [state, action, pending] = useActionState(submitMembership, null);
  const [selected, setSelected] = useState([]);
  const [agreement, setAgreement] = useState("");
  const feedback = useRef(null);
  useEffect(() => {
    if (state) feedback.current?.focus();
  }, [state]);

  function submit(event) {
    // Keep the form mounted with every answer intact while the server validates it.
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }
  if (state?.ok) return <div ref={feedback} tabIndex={-1} className="msg ok" role="status">Thank you! The FemRise team has received your application.{state.emailAccepted && " A confirmation email is on its way."}</div>;

  return <form action={action} onSubmit={submit} className="f membership">
    <p>Membership is free. All questions are required unless marked optional.</p>
    <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="two">
      <label>Full name<input name="name" required maxLength={80} autoComplete="name" /></label>
      <label>Age<input name="age" type="number" inputMode="numeric" required min="1" max="120" /></label>
    </div>
    <label>WhatsApp number<input name="phone" type="tel" required maxLength={20} autoComplete="tel" /></label>
    <label>Email address<input name="email" type="email" required maxLength={120} autoComplete="email" /></label>
    <label>Which area of Hyderabad do you live in?<input name="area" required maxLength={100} /></label>
    <fieldset>
      <legend>Which sports are you interested in?</legend>
      <small>Select at least one.</small>
      <div className="sport-options">
        {sports.map((sport, index) => <label key={sport} className="check">
          <input type="checkbox" name="sports" value={sport} required={index === 0 && !selected.length}
            checked={selected.includes(sport)} onChange={event => setSelected(event.target.checked ? [...selected, sport] : selected.filter(s => s !== sport))} />
          {sport}
        </label>)}
      </div>
    </fieldset>
    <fieldset>
      <legend>Have you participated in sports before?</legend>
      <div className="choices">{participation.map(answer => <label className="check" key={answer}>
        <input type="radio" name="participation" value={answer} required />{answer}
      </label>)}</div>
    </fieldset>
    <label>What is your current fitness or sports level?
      <select name="level" required defaultValue="">
        <option value="" disabled>Select your level</option>
        {levels.map(level => <option key={level}>{level}</option>)}
      </select>
    </label>
    <label>Why would you like to join FemRise?<textarea name="reason" rows={3} maxLength={500} required /></label>
    <fieldset>
      <legend>Do you agree to follow the <a href="#guidelines">FemRise community guidelines</a>?</legend>
      <div className="choices">{["Yes", "No"].map(answer => <label className="check" key={answer}>
        <input type="radio" name="agreement" value={answer} checked={agreement === answer} onChange={() => setAgreement(answer)} required />{answer}
      </label>)}</div>
      {agreement === "No" && <p role="alert">You need to agree to the guidelines to join FemRise.</p>}
    </fieldset>
    <label className="check"><input type="checkbox" name="whatsapp" value="yes" /> <span>Send me community and event updates on WhatsApp (optional).</span></label>
    <label className="check"><input type="checkbox" name="consent" value="yes" required /> <span>I agree to the <a href="/policies#privacy" target="_blank" rel="noopener">privacy policy</a> and consent to FemRise using my details to process this application.</span></label>
    {state?.error && <div ref={feedback} tabIndex={-1} className="msg err" role="alert">{state.error}</div>}
    <button className="btn" disabled={pending || agreement === "No"}>{pending ? "Submitting…" : "Join the club"}</button>
  </form>;
}
