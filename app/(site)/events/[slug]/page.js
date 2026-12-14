import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import RegisterForm from "./RegisterForm";
import { readDb, isUpcoming, isOpen, seatsTaken } from "@/lib/db";
import { inr, fmtDate, fmtTime } from "@/lib/format";
// Pages are built on first visit and then cached (see revalidate in the site layout).
export async function generateStaticParams() { return []; }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = (await readDb()).events.find((x) => x.slug === slug && x.published);
  if (!e) return {};
  const description = `${fmtDate(e.date)} at ${e.venue}. ${(e.description || "").slice(0, 120)}`;
  const image = e.image || e.gallery?.[0];
  return { title: e.title, description, openGraph: { title: `${e.title} · FemRise Club`, description, ...(image && { images: [image] }) } };
}
export default async function EventPage({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const e = db.events.find((x) => x.slug === slug && x.published);
  if (!e) notFound();
  const sport = db.sports.find((s) => s.slug === e.sport);
  const upcoming = isUpcoming(e);
  const open = isOpen(e);
  const left = Math.max(0, e.capacity - seatsTaken(db, e.id));
  // Description: first paragraph is the hero intro, the rest renders under "About this event".
  const [intro, ...more] = (e.description || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  // Inclusion lines may be "Title – explanation".
  const incl = (e.inclusions || []).map((s) => s.split(/\s[–-]\s/));
  const ld = { "@context": "https://schema.org", "@type": "SportsEvent", name: e.title, startDate: e.start ? `${e.date}T${e.start}:00+05:30` : e.date, ...(e.end && { endDate: `${e.date}T${e.end}:00+05:30` }), location: { "@type": "Place", name: e.venue, address: "Hyderabad, India" }, organizer: { "@type": "Organization", name: "FemRise Club" }, ...(open && { offers: { "@type": "Offer", price: e.price, priceCurrency: "INR", availability: left ? "https://schema.org/InStock" : "https://schema.org/SoldOut" } }) };
  return (
    <>
      <section className="hero event-hero" style={{ minHeight: "min(72vh,680px)" }}>
        <div className="copy">
          <Link href={upcoming ? "/events" : "/events?show=past"} className="label" style={{ textDecoration: "none" }}>← All events · {sport?.name}</Link>
          <span className="event-status">{open ? "Upcoming experience" : upcoming ? "Happening now" : "From the archive"}</span><h1 style={{ fontSize: "clamp(40px,5.4vw,76px)" }}>{e.title}</h1><p className="event-quick">{fmtDate(e.date)} · {e.start ? fmtTime(e.start) : "See details"} · {inr(e.price)}</p>
          <p className="lede">{intro}</p>
          {open && <div className="row"><a className="btn" href="#register" data-track="register_click" data-track-label={e.title}>{left ? `Save your spot · ${inr(e.price)}` : "Join the waitlist"}</a></div>}
        </div>
        <Photo className={e.image || e.gallery?.[0] ? "artwork" : ""} src={e.image || e.gallery?.[0]} sport={e.sport} pose={sport?.pose} alt={e.title} dark={!upcoming} priority />
      </section>
      <section className="band event-body"><div className="wrap grid2">
        <div>
          <h2>Event details</h2>
          <div className="tbl" style={{ border: 0, background: "none" }}><table><tbody>
            <tr><th>Date</th><td>{fmtDate(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</td></tr>
            {e.start && <tr><th>Time</th><td>{fmtTime(e.start)}{e.end ? ` – ${fmtTime(e.end)}` : " onwards"}</td></tr>}
            <tr><th>Venue</th><td>{e.venue}<br /><a href={e.venueLink || `https://www.google.com/maps/search/${encodeURIComponent(e.venue + " Hyderabad")}`} target="_blank" rel="noopener">Open in Maps</a></td></tr>
            <tr><th>Price</th><td>{inr(e.price)} {e.priceNote || "per person"}</td></tr>
            {open && <tr><th>Seats</th><td>{left ? `${left} spots available` : "Fully booked"}</td></tr>}
          </tbody></table></div>
          {e.recap && <><h3 style={{ marginTop: 32 }}>Recap</h3><p className="lede">{e.recap}</p></>}
        </div>
        <div id="register" className="event-booking">
          {upcoming && !open ? <div className="panel"><h3>Registration has closed</h3><p style={{ marginTop: 10 }}>This event is happening now. See what's coming up next.</p><Link className="btn" href="/events">Upcoming events</Link></div> : open ? (
            <div className="panel">
              <h3 style={{ marginBottom: 16 }}>{left ? "Register" : "This event is full"}</h3>
              {e.registrationLink ? <a className="btn" href={e.registrationLink} target="_blank" rel="noopener">Register on partner site</a>
                : left ? <RegisterForm eventId={e.id} price={e.price} title={e.title} />
                : <p>Visit <Link href="/contact">our contact page</Link> to join the waitlist.</p>}
            </div>
          ) : <div className="panel"><h3>This event has finished</h3><p style={{ marginTop: 10 }}>See what's coming up next.</p><Link className="btn" href="/events">Upcoming events</Link></div>}
        </div>
      </div></section>
      {(more.length > 0 || incl.length > 0) && <section className="band paper" style={{ paddingTop: "clamp(40px,5vw,72px)" }}><div className="wrap">
        {incl.length > 0 && <><span className="label">What's included</span><ul className="incl" style={{ margin: "18px 0 40px" }}>{incl.map(([t, d]) => <li key={t}><b>{t}</b>{d && <span>{d}</span>}</li>)}</ul></>}
        {more.length > 0 && <div className="prose"><span className="label">Good to know</span><div style={{ marginTop: 14 }}>{more.map((p, i) => { const [h, ...rest] = p.split("\n"); return /^[^.!?:]{1,40}$/.test(h) && rest.length ? <p key={i}><b>{h}</b>{rest.join("\n")}</p> : <p key={i}>{p}</p>; })}</div></div>}
      </div></section>}
      {e.gallery?.length > 0 && <section className="band paper" id="photos"><div className="wrap"><span className="label">The club archive</span><h2>Moments from <em>the day.</em></h2><div className="gallery editorial-gallery">{e.gallery.map((g,i) => <figure key={g+"-"+i}><img src={g} alt={e.title+" — event photo "+(i+1)} loading="lazy" /></figure>)}</div></div></section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
