"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";
// Sends an analytics event for any clicked element with data-track="event_name".
export default function TrackClicks() {
  useEffect(() => {
    const on = (e) => {
      const el = e.target.closest?.("[data-track]");
      if (el) track(el.dataset.track, { label: el.dataset.trackLabel || el.textContent.trim().slice(0, 60), path: location.pathname });
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);
  return null;
}
