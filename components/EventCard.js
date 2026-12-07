import Link from "next/link";
import Photo from "./Photo";
import { inr, fmtDate, fmtTime, day, mon } from "@/lib/format";
const Cal = () => <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>;
const Pin = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>;
export const when = (e) => fmtDate(e.date) + (e.start ? ` · ${fmtTime(e.start)}${e.end ? ` – ${fmtTime(e.end)}` : " onwards"}` : "");
export default function EventCard({ e, sport, past }) {
  const summary = (past && e.recap) || e.description?.split(/\n\s*\n/)[0];
  return (
    <article className="ev reveal">
      <Link href={`/events/${e.slug}`} tabIndex={-1} aria-hidden="true">
        <Photo className={past && e.gallery?.[0] ? "" : e.image || e.gallery?.[0] ? "artwork" : ""} src={past ? e.gallery?.[0] || e.image : e.image || e.gallery?.[0]} sport={e.sport} pose={sport?.pose} alt={e.title} dark={past}>
          
        </Photo>
      </Link>
      <div className="b">
        <div className="event-card-kicker"><span className="label">{sport?.name || "Event"}</span><span>{past ? "Completed" : `${day(e.date)} ${mon(e.date)}`}</span></div>
        <h3><Link href={`/events/${e.slug}`}>{e.title}</Link></h3>
        {summary && <p className="card-summary">{summary}</p>}
        <ul className="meta"><li><Cal />{when(e)}</li><li><Pin />{e.venue}</li></ul>
        <div className="foot">
          {past ? <><Link href={`/events/${e.slug}`} className="recap">Recap</Link>{e.gallery?.length > 0 && <Link href={`/events/${e.slug}#photos`} className="more">See photos →</Link>}</>
            : <><span className="price">{inr(e.price)}</span><Link className="btn" href={`/events/${e.slug}#register`}>Register</Link></>}
        </div>
      </div>
    </article>
  );
}
