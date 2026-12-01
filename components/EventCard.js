import Link from "next/link";
import Photo from "./Photo";
import { inr, fmtDate, fmtTime, day, mon } from "@/lib/format";
export default function EventCard({ e, sport, past, tag, d }) {
  return (
    <article className="ev reveal" style={d ? { "--d": d } : undefined}>
      <div className="pic">
        <Link href={`/events/${e.slug}`} tabIndex={-1} aria-hidden="true">
          <Photo src={e.image || e.gallery?.[0]} pose={sport?.pose} alt={e.title} dark={past} className="arch frame" />
        </Link>
        <div className="date"><b>{day(e.date)}</b><small>{mon(e.date)}</small></div>
        <span className="sticker tag">{tag || (past ? "memories ✿" : "beginners welcome ✿")}</span>
      </div>
      <div className="b">
        <span className="label">{sport?.name || "Event"}{past ? " · Past" : ""}</span>
        <h3><Link href={`/events/${e.slug}`}>{e.title}</Link></h3>
        {past ? <p className="meta">{e.recap || `${fmtDate(e.date)} · ${e.venue}`}</p> : (
          <p className="meta">{fmtDate(e.date)} · {fmtTime(e.start)}–{fmtTime(e.end)}<br />{e.venue}</p>
        )}
        <div className="foot">
          {past ? <><Link className="btn ghost" href={`/events/${e.slug}`}>Recap</Link><Link className="btn" href={`/events/${e.slug}#photos`}>See photos</Link></>
            : <><span className="price">{inr(e.price)}</span><Link className="btn arrow" href={`/events/${e.slug}#register`}>Register</Link></>}
        </div>
      </div>
    </article>
  );
}
