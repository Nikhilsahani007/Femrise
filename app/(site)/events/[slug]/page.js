import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import RegisterForm from "./RegisterForm";
import { readDb, isUpcoming, seatsTaken } from "@/lib/db";
import { inr, fmtDate, fmtTime } from "@/lib/format";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = (await readDb()).events.find((x) => x.slug === slug && x.published);
  return e ? { title: e.title, description: `${fmtDate(e.date)} at ${e.venue}. ${e.description.slice(0, 120)}` } : {};
}
export default async function EventPage({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const e = db.events.find((x) => x.slug === slug && x.published);
  if (!e) notFound();
  const sport = db.sports.find((s) => s.slug === e.sport);
  const upcoming = isUpcoming(e);
  const left = Math.max(0, e.capacity - seatsTaken(db, e.id));
  // Description: first paragraph is the hero intro, the rest renders under "About this event".
  const [intro, ...more] = (e.description || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  // Inclusion lines may be "Title – explanation".
  const incl = (e.inclusions || []).map((s) => s.split(/\s[–-]\s/));
  const ld = { "@context": "https://schema.org", "@type": "SportsEvent", name: e.title, startDate: e.start ? `${e.date}T${e.start}:00+05:30` : e.date, ...(e.end && { endDate: `${e.date}T${e.end}:00+05:30` }), location: { "@type": "Place", name: e.venue, address: "Hyderabad, India" }, organizer: { "@type": "Organization", name: "FemRise Club" }, ...(upcoming && { offers: { "@type": "Offer", price: e.price, priceCurrency: "INR", availability: left ? "https://schema.org/InStock" : "https://schema.org/SoldOut" } }) };
  const photos = [...new Set((e.gallery || []).filter(Boolean))];
  const cover = upcoming ? e.image || photos[0] : photos[0] || e.image;
  const gallery = photos.filter(src => src !== cover);
  const date = fmtDate(e.date, { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  const lead = upcoming ? intro : e.recap || intro;

  return (
    <>
      <section className="band session-intro">
        <div className="wrap session-spread">
          <div className="session-copy">
            <Link className="link" href={upcoming ? "/events" : "/events?show=past"}>← {upcoming ? "Upcoming events" : "Past events"}</Link>
            <p className="label">{sport?.name} · {date}</p>
            <h1>{e.title}</h1>
            <p className="lede">{lead}</p>
            <p className="session-venue">{e.venue}{e.start && <> · {fmtTime(e.start)}{e.end && ` – ${fmtTime(e.end)}`}</>}</p>
            {upcoming && <div className="row"><a className="btn" href="#register">{left ? `Register · ${inr(e.price)}` : "Join the waitlist"}</a></div>}
          </div>
          <figure className="session-cover" id={cover && photos.includes(cover) ? "first-photo" : undefined}>
            <Photo src={cover} className={cover && cover === e.image ? "artwork" : ""} pose={sport?.pose} sport={e.sport} alt={cover === e.image && e.image ? `${e.title} event poster` : e.title} priority />
          </figure>
        </div>
      </section>
      {photos.length > 0 && <section className="band session-album" id="photos"><div className="wrap">
        <h2>Session photos</h2>
        {gallery.length > 0 ? <div className="session-photos">{gallery.map((src, i) =>
          <a key={src} href={src} aria-label={`Open full photo from ${e.title}, ${i + 1}`}><img src={src} alt={`${e.title} session photograph`} loading="lazy" /></a>
        )}</div> : <a className="link" href={photos[0]}>Open the session photo in full size</a>}
      </div></section>}
      <section className="band session-body"><div className="wrap session-columns">
        <div className="session-notes">
          <h2>{upcoming ? "Plan your visit" : "About the session"}</h2>
          {!upcoming && e.recap && intro && intro !== e.recap && <p>{intro}</p>}
          <dl className="session-facts">
            <div><dt>Venue</dt><dd>{e.venue} <a href={e.venueLink || `https://www.google.com/maps/search/${encodeURIComponent(e.venue + " Hyderabad")}`} target="_blank" rel="noopener">Map ↗</a></dd></div>
            <div><dt>Fee</dt><dd>{inr(e.price)} {e.priceNote || "per person"}</dd></div>
            {upcoming && <div><dt>Availability</dt><dd>{left ? `${left} spots available` : "Fully booked"}</dd></div>}
          </dl>
          {incl.length > 0 && <><h3>{upcoming ? "What’s included" : "Session highlights"}</h3><ul className="incl">{incl.map(([t, ...d]) => <li key={t}><b>{t}</b>{d.length > 0 && <span>{d.join(" – ")}</span>}</li>)}</ul></>}
          {more.map((paragraph, i) => {
            const [heading, ...lines] = paragraph.split("\n");
            return lines.length && heading.length < 45
              ? <div key={i}><h3>{heading}</h3><p>{lines.join("\n")}</p></div>
              : <p key={i}>{paragraph}</p>;
          })}
        </div>
        {upcoming ? <aside className="panel event-booking" id="register">
          <h2>{left ? "Register" : "This event is full"}</h2>
              {e.registrationLink ? <a className="btn" href={e.registrationLink} target="_blank" rel="noopener">Register on partner site</a>
                : left ? <RegisterForm eventId={e.id} price={e.price} title={e.title} />
                : <p>Visit <Link href="/contact">our contact page</Link> to join the waitlist.</p>}
        </aside> : <aside className="session-next">
          {e.image && cover !== e.image && <a href={e.image}><img src={e.image} alt={`Original ${e.title} poster`} loading="lazy" /></a>}
          <Link className="link" href="/events">Explore upcoming events →</Link>
        </aside>}
      </div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
