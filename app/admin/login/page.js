"use client";
import { useActionState } from "react";
import { login } from "@/lib/actions";
export default function Login() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <section className="band" style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "var(--paper)" }}>
      <form action={action} className="f panel" style={{ width: "min(400px,100%)" }}>
        <img src="/logo.png" alt="FemRise Club" style={{ height: 90, width: "auto", margin: "0 auto 8px" }} />
        <h1 style={{ fontSize: 30, textAlign: "center" }}>Admin</h1>
        {state?.error && <div className="msg err" role="alert">{state.error}</div>}
        <label>Password<input name="password" type="password" required autoFocus autoComplete="current-password" /></label>
        <button className="btn" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </section>
  );
}
