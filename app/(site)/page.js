import Link from "next/link";
import Photo from "@/components/Photo";
import EnquiryForm from "@/components/EnquiryForm";
import EventPopup from "@/components/EventPopup";
import { readDb, isUpcoming } from "@/lib/db";
import { fmtDate, fmtTime, inr } from "@/lib/format";

export const dynamic = "force-dynamic";

const steps = [["Pick a session", "Browse upcoming events and choose a sport that feels like you."], ["Register and pay", "Two minutes online. Seats are limited to keep groups small."], ["Join the group", "You'll get a confirmation email and an invite to the event WhatsApp group."], ["Show up and play", "Coach, kit and team are waiting. That's the hardest part done."]];
const trust = [["Beginner first", "Coaches teach the basics before anything else"], ["Women only", "Women-only spaces, female coaches wherever possible"], ["All included", "Kit, coaching and venue in one price"], ["Small groups", "Capped entries so nobody gets lost"]];

// Sets the last sentence of an (admin-editable) headline in italics.
function Title({ text }) {
  const i = text.lastIndexOf(". ");
  return i < 0 ? text : <>{text.slice(0, i + 1)} <em>{text.slice(i + 2)}</em></>;
}
const intro = (e) => (e.description || "").split(/\n\s*\n/)[0];
const Story = ({ e, sport, lead }) => (
  <Link href={`/events/${e.slug}`} className="story reveal">
    <Photo src={e.image || e.gallery?.[0]} pose={sport?.pose} alt={e.title} dark={lead} />
    <span className="label">{sport?.name} · {fmtDate(e.date, { day: "numeric", month: "long", year: "numeric" })}</span>
    <h3>{e.title}</h3>{lead && <p>{e.recap || intro(e)}</p>}
  </Link>
);

export default async function Home() {
  const db = await readDb();
  const { site, sports } = db;
  const events = db.events.filter((e) => e.published).sort((a, b) => a.date.localeCompare(b.date));
  const next = events.find(isUpcoming);
  const past = events.filter((e) => !isUpcoming(e)).reverse();
  const sp = (slug) => sports.find((s) => s.slug === slug);
  const active = sports.filter((s) => s.active);

  return (
    <>
      {next && <EventPopup event={next} when={`${fmtDate(next.date, { weekday: "short", day: "numeric", month: "short" })}${next.start ? ` · ${fmtTime(next.start)}${next.end ? `–${fmtTime(next.end)}` : ""}` : ""}`} />}
      <section className="cover">
        <Photo src={site.heroImage} pose="run" alt="Women playing sport with FemRise" priority />
        <div className="in">
          <span className="label">Hyderabad · Women only · Est. 2026</span>
          <h1><Title text={site.heroTitle?.toLowerCase() === "driven by sport. united by women." ? "Driven by Sport. United by Women." : site.heroTitle} /></h1>
          <p>{site.heroText}</p>
          <div className="row" style={{ justifyContent: "center", marginTop: 8 }}><Link className="btn light" href="/events">Upcoming events</Link><Link className="btn line" href="/community#join">Join the club</Link></div>
        </div>
      </section>

      <div className="club-index" aria-label="Club activities"><div className="wrap"><span className="label">Made for the first move</span><div className="club-index-links">{active.map(s => <Link key={s.slug} href={`/sports/${s.slug}`}>{s.name}</Link>)}</div></div></div>
      <section className="band manifesto"><div className="wrap reveal">
        <span className="label">The club</span>
        <p className="big">Come for the sport. Stay for the <em>sisterhood.</em></p>
        <p className="lede" style={{ margin: "0 auto 28px" }}>{site.intro}</p>
        <Link href="/about" className="link">Our story</Link>
      </div></section>

      {next && <section className="band paper"><div className="wrap">
        <div className="head"><div><span className="label">Next up</span><h2 style={{ marginTop: 12, marginBottom: 0 }}>Save your <em>spot.</em></h2></div><Link className="link" href="/events">All events</Link></div>
        <article className="feature reveal">
          <Link href={`/events/${next.slug}`} tabIndex={-1} aria-hidden="true" style={{ display: "grid" }}><Photo src={next.image || next.gallery?.[0]} pose={sp(next.sport)?.pose} alt={next.title} /></Link>
          <div className="b">
            <span className="label">{sp(next.sport)?.name || "Event"}</span>
            <h3>{next.title}</h3>
            <p className="lede" style={{ margin: 0 }}>{intro(next)}</p>
            <div className="facts">
              <div><small>Date</small><b>{fmtDate(next.date, { weekday: "short", day: "numeric", month: "short" })}</b></div>
              <div><small>Time</small><b>{next.start ? `${fmtTime(next.start)}${next.end ? `–${fmtTime(next.end)}` : "+"}` : "TBC"}</b></div>
              <div><small>Price</small><b>{inr(next.price)}</b></div>
            </div>
            <p style={{ margin: 0, fontSize: 15, color: "var(--mute)" }}>{next.venue}</p>
            <div className="row" style={{ marginTop: 6 }}><Link className="btn" href={`/events/${next.slug}#register`}>Register</Link><Link className="link" href={`/events/${next.slug}`}>Event details</Link></div>
          </div>
        </article>
      </div></section>}

      <section className="band"><div className="wrap">
        <div className="head"><div><span className="label">Explore</span><h2 style={{ marginTop: 12, marginBottom: 0 }}>Pick your <em>sport.</em></h2></div><Link className="link" href="/sports">All sports</Link></div>
        <div className="rail">
          {active.map((s, i) => <Link key={s.slug} href={`/sports/${s.slug}`} className="sport reveal"><Photo src={s.image} pose={s.pose} alt={s.name} dark={i % 2 === 1} /><small>{String(i + 1).padStart(2, "0")}</small><span>{s.name}</span></Link>)}
        </div>
      </div></section>

      <section className="band dark"><div className="wrap start">
        <div className="reveal"><span className="label">Start here</span><h2 style={{ margin: "14px 0 20px" }}>New to sport? <em>Perfect.</em></h2>
          <p className="lede">You don’t need experience, a team or a particular fitness level. Come solo, wear what feels comfortable for your sport, and discover something new with a supportive group of women.</p>
          <Link className="btn light" href="/events" style={{ marginTop: 12 }}>Find your first session</Link></div>
        <ol className="reveal">{steps.map(([t, d]) => <li key={t}><div><b>{t}</b><p style={{ margin: 0 }}>{d}</p></div></li>)}</ol>
      </div></section>

      {past.length > 0 && <section className="band"><div className="wrap">
        <div className="head"><div><span className="label">From the club</span><h2 style={{ marginTop: 12, marginBottom: 0 }}>The FemRise <em>journal.</em></h2></div><Link className="link" href="/events?show=past">All past events</Link></div>
        <div className="journal">
          <Story e={past[0]} sport={sp(past[0].sport)} lead />
          {past.length > 1 && <div className="side">{past.slice(1, 3).map((e) => <Story key={e.id} e={e} sport={sp(e.sport)} />)}</div>}
        </div>
      </div></section>}

      <section className="band tight"><div className="wrap trust">{trust.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}</div></section>

      <section className="band paper"><div className="wrap grid2">
        <div className="reveal"><span className="label">Collaborate</span><h2 style={{ marginTop: 12 }}>Creators, brands and <em>academies.</em></h2><p className="lede">Influencers who want to play and share, brands that back women in sport, and academies that want new players: let's build something together.</p>
          <Link className="link" href="/collaborate">Collaboration options</Link></div>
        <div className="panel reveal"><EnquiryForm defaultType="Collaboration" showHandle types={["Collaboration", "Sponsorship", "Academy partnership"]} /></div>
      </div></section>

      <section className="closing" id="join">
        <Photo src={past[0]?.gallery?.[1]} pose="racket" dark alt="" />
        <div className="in">
          <span className="label">Play with us</span>
          <h2>Come on your own.<br/><em>Find your people.</em></h2>
          <p className="lede">Join the FemRise community for first access to events, programmes and members-only meetups.</p>
          <div className="row" style={{ justifyContent: "center" }}><Link className="btn light" href="/community#join">Join FemRise</Link><a className="btn line" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Ask on WhatsApp</a></div>
        </div>
      </section>
    </>
  );
}
