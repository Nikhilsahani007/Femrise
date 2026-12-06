"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

// Promo popup for the next event; shown once per browser session.
export default function EventPopup({ event, when }) {
  const ref = useRef(null);
  const key = `popup:${event.slug}`;
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(key); } catch {}
    if (seen) return;
    const t = setTimeout(() => ref.current?.showModal(), 1500);
    return () => clearTimeout(t);
  }, [key]);
  const close = () => {
    ref.current?.close();
  };
  const remember = () => { try { sessionStorage.setItem(key, "1"); } catch {} };
  return (
    <dialog ref={ref} className="promo" aria-labelledby="promo-t" onClose={remember} onClick={(e) => e.target === ref.current && close()}>
      <button className="x" onClick={close} aria-label="Close">×</button>
      {event.image && <img src={event.image} alt={`${event.title} poster`} />}
      <div className="b">
        <span className="tag">Registrations close soon</span>
        <h2 id="promo-t">{event.title}</h2>
        <p>{when}{event.venue ? ` · ${event.venue}` : ""}</p>
        <div className="row"><Link className="btn" href={`/events/${event.slug}#register`} onClick={close}>Book your spot</Link><Link className="link" href={`/events/${event.slug}`} onClick={close}>Details</Link></div>
      </div>
    </dialog>
  );
}
