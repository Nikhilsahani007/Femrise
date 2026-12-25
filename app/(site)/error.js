"use client";
import { useEffect } from "react";
import Link from "next/link";
export default function SiteError({ error, reset }) {
  useEffect(() => { console.error(JSON.stringify({ level: "error", event: "page_error", message: error?.message, digest: error?.digest })); }, [error]);
  return (
    <section className="band"><div className="wrap" style={{ textAlign: "center", maxWidth: 640 }}>
      <span className="label">Something went wrong</span>
      <h1 style={{ marginTop: 14 }}>Missed <em>the shot.</em></h1>
      <p className="lede" style={{ margin: "16px auto 24px" }}>This page didn’t load properly. Please try again, or message us on WhatsApp if it keeps happening.</p>
      <div className="row" style={{ justifyContent: "center" }}><button className="btn" onClick={() => reset()}>Try again</button><Link className="link" href="/">Go to the homepage</Link></div>
    </div></section>
  );
}
