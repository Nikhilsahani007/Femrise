"use client";
import { track as vercelTrack } from "@vercel/analytics";
// One call sends the event to Vercel Analytics and, if configured, Google Analytics.
export function track(name, props = {}) {
  try { vercelTrack(name, props); } catch {}
  try { window.gtag?.("event", name, props); } catch {}
}
