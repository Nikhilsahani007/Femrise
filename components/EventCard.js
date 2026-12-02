import Link from "next/link";
import Photo from "./Photo";
import { inr, fmtDate, fmtTime, day, mon } from "@/lib/format";
export default function EventCard({ e, sport, past }) {
  return (
    <article className="ev reveal">
      <Link href={`/events/${e.slug}`} tabIndex={-1} aria-hidden="true">
        <Photo src={e.image || e.gallery?.[0]} pose={sport?.pose} alt={e.title} dark={past}>
          <div className="date"><b>{day(e.date)}</b><small>{mon(e.date)}</small></div>
        </Photo>
      </Link>
      <div className="b">
        <span className="label">{sport?.name || "Event"}{past ? " · Past" : ""}</span>
        <h3><Link href={`/events/${e.slug}`}>{e.title}</Link></h3>
        {past ? <p style={{ fontSize: 15, color: "var(--mute)" }}>{e.recap || `${fmtDate(e.date)} · ${e.venue}`}</p> : (
          <dl><dt>When</dt><dd>{fmtDate(e.date)} · {fmtTime(e.start)}–{fmtTime(e.end)}</dd><dt>Where</dt><dd>{e.venue}</dd>{e.inclusions?.length ? <><dt>Includes</dt><dd>{e.inclusions.join(", ")}</dd></> : null}</dl>
        )}
        <div className="foot">
          {past ? <Link className="btn ghost" href={`/events/${e.slug}#photos`}>Recap & photos</Link> : <><span className="price">{inr(e.price)}</span><Link className="btn" href={`/events/${e.slug}#register`}>Save your spot</Link></>}
        </div>
      </div>
    </article>
  );
}
