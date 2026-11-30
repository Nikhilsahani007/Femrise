import Link from "next/link";
import Photo from "@/components/Photo";
import EventCard from "@/components/EventCard";
import EnquiryForm from "@/components/EnquiryForm";
import { readDb, isUpcoming } from "@/lib/db";
import { fmtDate, day } from "@/lib/format";

export const dynamic = "force-dynamic";

const different = [
  ["Built for beginners", "Every session assumes you've never played. Coaches teach the basics first, so nobody feels behind."],
  ["Women-only spaces", "Women-only batches, women coaches wherever possible, and venues we've checked for comfort and safety."],
  ["Everything included", "Kit, coaching and venue are in the price. Just bring water and turn up."],
  ["A new sport every month", "Swimming one month, shooting the next. Find the sport you love without committing to a year-long membership."],
  ["A team beyond the game", "WhatsApp groups, brunches and repeat meetups turn first sessions into real friendships."],
];

export default async function Home() {
  const db = await readDb();
  const { site, sports } = db;
  const events = db.events.filter((e) => e.published).sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = events.filter(isUpcoming);
  const past = events.filter((e) => !isUpcoming(e)).reverse();
  const next = upcoming[0];
  const sp = (slug) => sports.find((s) => s.slug === slug);
  const photos = past.flatMap((e) => e.gallery || []).slice(0, 6);
  const active = sports.filter((s) => s.active);

  return (
    <>
      <section className="hero">
        <div className="copy">
          {next && <Link className="next" href={`/events/${next.slug}`}><b>{day(next.date)}</b><span>Next up · {fmtDate(next.date)}<br /><strong>{next.title}</strong></span></Link>}
          <h1>{site.heroTitle}</h1>
          <p className="lede">{site.heroText}</p>
          <div className="row"><Link className="btn" href="/events">See upcoming events</Link><Link className="btn ghost" href="/sports">Explore sports</Link></div>
        </div>
        <Photo src={site.heroImage} pose="run" alt="Women playing sport with FemRise" priority />
      </section>

      <div className="marquee" aria-hidden="true"><div>{[...active, ...active].map((s, i) => <span key={i}>{s.name}&nbsp;&nbsp;·&nbsp;&nbsp;</span>)}</div></div>

      <section className="band"><div className="wrap grid2" style={{ alignItems: "end" }}>
        <h2 className="reveal" style={{ fontSize: "clamp(32px,4.4vw,56px)" }}>A women's sports club for the curious, the rusty and the brand new.</h2>
        <div className="reveal"><p className="lede">{site.intro}</p><Link href="/about" className="btn ghost">Our story</Link></div>
      </div></section>

      <section className="band" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="head"><div><span className="label">Explore sports</span><h2 style={{ marginTop: 12 }}>Pick your sport</h2></div><Link className="btn ghost" href="/sports">All sports</Link></div>
        <div className="grid4">
          {active.map((s, i) => <Link key={s.slug} href={`/sports/${s.slug}`} className="sport reveal"><Photo src={s.image} pose={s.pose} alt={s.name} dark={i % 2 === 1} /><span>{s.name}</span></Link>)}
          <Link href="/contact" className="sport more reveal"><span>More sports coming. Suggest one →</span></Link>
        </div>
      </div></section>

      <section className="band redband"><div className="wrap">
        <div className="head"><div><span className="label">Upcoming events</span><h2 style={{ marginTop: 12 }}>Save your spot</h2></div><Link className="btn light" href="/events">All events</Link></div>
        {upcoming.length ? <div className="grid3">{upcoming.slice(0, 3).map((e) => <EventCard key={e.id} e={e} sport={sp(e.sport)} />)}</div> : <p className="lede">New events are announced on Instagram first. Follow @{site.instagram}.</p>}
      </div></section>

      <section className="band"><div className="wrap grid2">
        <div><span className="label">What makes us different</span><h2 style={{ marginTop: 12 }}>More than a sports class</h2><p className="lede">We're not a gym and we're not just an event page. FemRise is a club: you come for the sport and stay for the people.</p></div>
        <div className="num">{different.map(([t, d]) => <div key={t} className="reveal"><div><h3 style={{ marginBottom: 6 }}>{t}</h3><p style={{ margin: 0, color: "var(--mute)" }}>{d}</p></div></div>)}</div>
      </div></section>

      <section className="band dark"><div className="wrap grid2" style={{ alignItems: "center" }}>
        <h2 style={{ fontSize: "clamp(40px,6vw,80px)" }}>Never played before? Perfect.</h2>
        <div><p className="lede" style={{ color: "#cfc8bb" }}>Most of our members hadn't picked up a racket, bat or bow in years. Come solo. Warm-ups, coaching and small groups do the rest, and you'll leave with plans for next week.</p><Link className="btn light" href="/events">Find your first session</Link></div>
      </div></section>

      <section className="band paper"><div className="wrap">
        <div className="head"><div><span className="label">Community</span><h2 style={{ marginTop: 12 }}>Moments from the club</h2></div><div className="row"><Link className="btn ghost" href="/gallery">Full gallery</Link><a className="btn" href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener">Follow @{site.instagram}</a></div></div>
        <div className="grid3">
          {(photos.length ? photos : [0, 1, 2]).slice(0, 3).map((p, i) => <Photo key={i} src={typeof p === "string" ? p : null} pose={["swim", "racket", "ride"][i]} dark={i === 1} alt="FemRise community moment" style={{ aspectRatio: "4/5" }} className="reveal" />)}
        </div>
        {past[0] && <p style={{ marginTop: 20 }}>Latest: <Link href={`/events/${past[0].slug}`}>{past[0].title}</Link>{past[0].recap ? ` · ${past[0].recap}` : ""}</p>}
      </div></section>

      <section className="band redband"><div className="wrap">
        <span className="label">How it works</span><h2 style={{ marginTop: 12, marginBottom: 40 }}>From sign-up to game day</h2>
        <div className="steps">
          <div><h3>Pick a session</h3><p>Browse upcoming events and choose a sport that feels like you.</p></div>
          <div><h3>Register and pay</h3><p>Two minutes online. Seats are limited to keep groups small.</p></div>
          <div><h3>Join the group</h3><p>You'll get a confirmation email and an invite to the event WhatsApp group.</p></div>
          <div><h3>Show up and play</h3><p>Coach, kit and team are waiting. That's the hardest part done.</p></div>
        </div>
      </div></section>

      <section className="band"><div className="wrap grid2">
        <div><span className="label">Collaborate</span><h2 style={{ marginTop: 12 }}>Creators, brands and academies</h2><p className="lede">Influencers who want to play and share, brands that back women in sport, and academies that want new players: let's build something together.</p>
          <div className="row"><Link className="btn ghost" href="/collaborate">Collaboration options</Link></div></div>
        <div className="panel"><EnquiryForm defaultType="Collaboration" showHandle types={["Collaboration", "Sponsorship", "Academy partnership"]} /></div>
      </div></section>

      <section className="band dark" id="join"><div className="wrap" style={{ textAlign: "center" }}>
        <img src="/logo.png" alt="" style={{ height: 120, width: "auto", margin: "0 auto 28px", filter: "brightness(0) invert(.96)" }} />
        <h2>Your team is waiting.</h2>
        <p className="lede" style={{ margin: "0 auto 28px", color: "#cfc8bb" }}>Join the FemRise community for first access to events, programmes and members-only meetups.</p>
        <div className="row" style={{ justifyContent: "center" }}><Link className="btn light" href="/community#join">Join FemRise</Link><a className="btn ghost" style={{ color: "var(--bg)", borderColor: "var(--bg)" }} href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Ask on WhatsApp</a></div>
      </div></section>
    </>
  );
}
