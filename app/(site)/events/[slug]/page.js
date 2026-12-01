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
  const ld = { "@context": "https://schema.org", "@type": "SportsEvent", name: e.title, startDate: `${e.date}T${e.start}:00+05:30`, endDate: `${e.date}T${e.end}:00+05:30`, location: { "@type": "Place", name: e.venue, address: "Hyderabad, India" }, organizer: { "@type": "Organization", name: "FemRise Club" }, offers: { "@type": "Offer", price: e.price, priceCurrency: "INR", availability: left ? "https://schema.org/InStock" : "https://schema.org/SoldOut" } };
  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="copy">
          <Link href="/events" className="label" style={{ textDecoration: "none" }}>← All events · {sport?.name}</Link>
          <h1 style={{ fontSize: "clamp(40px,5.4vw,76px)" }}>{e.title}</h1>
          <p className="lede">{e.description}</p>
          {upcoming && <div className="row"><a className="btn" href="#register">{left ? `Save your spot · ${inr(e.price)}` : "Join the waitlist"}</a></div>}
        </div>
        <Photo src={e.image || e.gallery?.[0]} pose={sport?.pose} alt={e.title} dark={!upcoming} priority className="arch frame" style={{ aspectRatio: "4/5", maxWidth: 440, width: "100%", marginInline: "auto" }} />
      </div></section>
      <section className="band"><div className="wrap grid2">
        <div>
          <h2>Event details</h2>
          <div className="tbl" style={{ border: 0, background: "none" }}><table><tbody>
            <tr><th>Date</th><td>{fmtDate(e.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</td></tr>
            <tr><th>Time</th><td>{fmtTime(e.start)} – {fmtTime(e.end)}</td></tr>
            <tr><th>Venue</th><td>{e.venue}<br /><a href={`https://www.google.com/maps/search/${encodeURIComponent(e.venue + " Hyderabad")}`} target="_blank" rel="noopener">Open in Maps</a></td></tr>
            <tr><th>Price</th><td>{inr(e.price)} per person</td></tr>
            {e.inclusions?.length > 0 && <tr><th>Includes</th><td>{e.inclusions.join(" · ")}</td></tr>}
            {upcoming && <tr><th>Seats</th><td>{left ? `${left} of ${e.capacity} left` : "Fully booked"}</td></tr>}
          </tbody></table></div>
          {e.recap && <><h3 style={{ marginTop: 32 }}>Recap</h3><p className="lede">{e.recap}</p></>}
        </div>
        <div id="register">
          {upcoming ? (
            <div className="panel">
              <h3 style={{ marginBottom: 16 }}>{left ? "Register" : "This event is full"}</h3>
              {e.registrationLink ? <a className="btn" href={e.registrationLink} target="_blank" rel="noopener">Register on partner site</a>
                : left ? <RegisterForm eventId={e.id} price={e.price} title={e.title} />
                : <p>Message us on <a href={`https://wa.me/${db.site.whatsapp}?text=${encodeURIComponent("Waitlist: " + e.title)}`}>WhatsApp</a> to join the waitlist.</p>}
            </div>
          ) : <div className="panel"><h3>This event has finished</h3><p style={{ marginTop: 10 }}>See what's coming up next.</p><Link className="btn" href="/events">Upcoming events</Link></div>}
        </div>
      </div></section>
      {e.gallery?.length > 0 && <section className="band paper" id="photos"><div className="wrap"><h2>Photos</h2><div className="gallery">{e.gallery.map((g) => <Photo key={g} src={g} alt={e.title} />)}</div></div></section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
