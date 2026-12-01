import Link from "next/link";
import Photo from "@/components/Photo";
import EventCard from "@/components/EventCard";
import EnquiryForm from "@/components/EnquiryForm";
import { readDb, isUpcoming } from "@/lib/db";
import { fmtDate, fmtTime, day, mon } from "@/lib/format";
import { faqs } from "@/lib/faqs";

export const dynamic = "force-dynamic";

const different = [
  ["🌱", "Built for beginners", "Every session assumes you've never played. Coaches teach the basics first, so nobody feels behind."],
  ["💪", "Women-only spaces", "Women-only batches, women coaches wherever possible, and venues we've checked for comfort and safety."],
  ["🎒", "Everything included", "Kit, coaching and venue are in the price. Just bring water and turn up."],
  ["🗓️", "A new sport every month", "Swimming one month, shooting the next. Find the sport you love without a year-long membership."],
  ["🫶", "A team beyond the game", "WhatsApp groups, brunches and repeat meetups turn first sessions into real friendships."],
];
const ribbon = ["A new sport every month", "Women only. Always.", "Never played? Perfect.", "Coach, kit and venue included", "Small groups, big cheers", "Made in Hyderabad"];
const steps = [["Pick a session", "Browse upcoming events and choose a sport that feels like you."], ["Register and pay", "Two minutes online. Seats are limited to keep groups small."], ["Join the group", "You'll get a confirmation email and an invite to the event WhatsApp group."], ["Show up and play", "Coach, kit and team are waiting. That's the hardest part done."]];
const people = ["Never played a sport", "Ex school captain", "Gym dropout", "New to Hyderabad", "Gachibowli techie", "College student", "Working mom", "Back after a break", "Competitive streak", "Here for the friends", "Morning person (allegedly)", "Weekend warrior", "Yoga regular", "40 and fearless", "Shy at first", "Loves a scoreboard", "Just curious"];
const emoji = { swimming: "🏊‍♀️", "horse-riding": "🐎", badminton: "🏸", shooting: "🎯", pickleball: "🏓", cricket: "🏏", "martial-arts": "🥋" };
const Spark = ({ className }) => <svg className={`sparkle ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" /></svg>;

// Puts the last sentence of the (admin-editable) hero title on a highlighter swash.
function Swash({ text }) {
  const i = text.lastIndexOf(". ");
  if (i < 0) return text;
  return <>{text.slice(0, i + 1)} <mark className="swash">{text.slice(i + 2)}</mark></>;
}

export default async function Home() {
  const db = await readDb();
  const { site, sports } = db;
  const events = db.events.filter((e) => e.published).sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = events.filter(isUpcoming);
  const past = events.filter((e) => !isUpcoming(e)).reverse();
  const next = upcoming[0];
  const sp = (slug) => sports.find((s) => s.slug === slug);
  const photos = past.flatMap((e) => e.gallery || []);
  const active = sports.filter((s) => s.active);
  const strip = [...ribbon, ...ribbon].map((t, i) => <span key={i}>{t} ✿</span>);

  return (
    <>
      <section className="hero"><div className="wrap">
        <div className="copy">
          <span className="label reveal">Hyderabad's women's sports club 🏸</span>
          <h1 className="reveal" style={{ "--d": ".08s" }}><Swash text={site.heroTitle} /></h1>
          <p className="lede reveal" style={{ "--d": ".16s" }}>{site.heroText}</p>
          <em className="reveal" style={{ "--d": ".2s" }}>Because "someday" is not a sport. 🔥</em>
          <div className="row reveal" style={{ "--d": ".24s" }}><Link className="btn arrow" href="/events">See upcoming events</Link><Link className="btn ghost" href="/about">Our story</Link></div>
          <span className="hand reveal" style={{ "--d": ".3s" }}>For the curious, the rusty and the brand new. 🌱</span>
          {next && <Link className="next reveal" style={{ "--d": ".36s" }} href={`/events/${next.slug}`}>
            <span className="d"><b>{day(next.date)}</b><small>{mon(next.date)}</small></span>
            <span><small className="k">Next up · {fmtDate(next.date, { weekday: "short" })} {fmtTime(next.start)}</small><strong>{next.title}</strong></span>
            <span className="go" aria-hidden="true">→</span>
          </Link>}
        </div>
        <div className="collage reveal" style={{ "--d": ".15s" }}>
          <Photo src={site.heroImage} pose="run" alt="Women playing sport with FemRise" priority className="main arch frame floaty" />
          <Photo src={photos[0]} pose="swim" dark alt="" className="round circle frame floaty alt" />
          <Photo src={photos[1]} pose="racket" alt="" className="square tilt frame" />
          <span className="sticker s1">come solo, leave with a team</span>
          <span className="sticker pink s2">women only ✿</span>
          <svg className="badge-spin spin-slow" viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
            <circle cx="60" cy="60" r="58" fill="var(--card)" />
            <text fill="var(--red)" style={{ font: "600 11.5px var(--sans)", letterSpacing: "2.4px" }}><textPath href="#ring">FEMRISE CLUB ✿ HYDERABAD ✿ </textPath></text>
            <path d="M60 44C61 54 64 57 74 60 64 61 61 64 60 76 59 64 56 61 46 60 56 57 59 54 60 44Z" fill="var(--red)" />
          </svg>
          <Spark className="sp1" /><Spark className="sp2" />
        </div>
      </div></section>

      <div className="ribbon" aria-hidden="true">
        <div className="row-m r1"><div className="track">{strip}</div></div>
        <div className="row-m r2"><div className="track">{strip}</div></div>
      </div>

      <section className="band"><div className="wrap story">
        <div className="pic reveal"><Photo src={past[0]?.gallery?.[2]} pose="ride" alt="FemRise members at a session" className="arch frame" /><span className="sticker pink">Hyderabad · women only</span></div>
        <div className="reveal" style={{ "--d": ".1s" }}>
          <span className="label">The story behind the club</span>
          <h2 style={{ marginTop: 14 }}>It started with no one to go with.</h2>
          <p className="lede">{site.story}</p>
          <Link href="/about" className="btn ghost arrow">Read our story</Link>
        </div>
      </div></section>

      <section className="band paper"><div className="wrap">
        <div className="center reveal" style={{ marginBottom: 40 }}><span className="label">Why FemRise</span><h2 style={{ marginTop: 14 }}>What makes FemRise different?</h2></div>
        <div className="cards5">{different.map(([e, t, d], i) => <div key={t} className="pcard reveal" style={{ "--d": `${i * 0.07}s` }}><span className="n">{String(i + 1).padStart(2, "0")}<i>{e}</i></span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head reveal"><div><span className="label">Upcoming</span><h2 style={{ marginTop: 14, marginBottom: 0 }}>Save your spot.</h2></div><Link className="btn ghost arrow" href="/events">All events</Link></div>
        {upcoming.length ? <div className="grid3">{upcoming.slice(0, 3).map((e, i) => <EventCard key={e.id} e={e} sport={sp(e.sport)} tag={i === 0 ? "don't miss ♡" : undefined} d={`${i * 0.08}s`} />)}</div> : <p className="lede">New events are announced on Instagram first. Follow @{site.instagram}.</p>}
      </div></section>

      {past.length > 0 && <section className="band blush"><div className="wrap">
        <div className="head reveal"><div><span className="label">Past events</span><h2 style={{ marginTop: 14, marginBottom: 0 }}>Recently at FemRise.</h2></div><Link className="btn ghost arrow" href="/events?show=past">All past events</Link></div>
        <div className="grid3">{past.slice(0, 3).map((e, i) => <EventCard key={e.id} e={e} sport={sp(e.sport)} past d={`${i * 0.08}s`} />)}</div>
      </div></section>}

      <section className="band"><div className="wrap">
        <div className="center reveal" style={{ marginBottom: 40 }}><span className="label">One club, many sports</span><h2 style={{ marginTop: 14 }}>There's always a new sport to try.</h2></div>
        <div className="tiles">{active.map((s, i) => <Link key={s.slug} href={`/sports/${s.slug}`} className="tile reveal" style={{ "--d": `${(i % 5) * 0.06}s` }}><span className="big" aria-hidden="true">{s.name[0]}</span><span className="emo" aria-hidden="true">{emoji[s.slug] || "✨"}</span><h3>{s.name}</h3><p>{s.blurb}</p></Link>)}</div>
        <p className="hand center reveal" style={{ marginTop: 32 }}>Different sports. Different women. One club. ❤️</p>
      </div></section>

      <section className="band" style={{ paddingTop: 0 }}><div className="wrap solo reveal">
        <h2>Never played before? <b>Perfect.</b></h2>
        <div><p className="lede">Most of our members hadn't picked up a racket, bat or bow in years. Come solo. Warm-ups, coaching and small groups do the rest, and you'll leave with plans for next week.</p><Link className="btn light arrow" href="/events">Find your first session</Link></div>
      </div></section>

      <section className="band paper"><div className="wrap">
        <div className="center reveal" style={{ marginBottom: 40 }}><span className="label">How it works</span><h2 style={{ marginTop: 14 }}>Four small steps to game day.</h2></div>
        <div className="steps">{steps.map(([t, d], i) => <div key={t} className="reveal" style={{ "--d": `${i * 0.08}s` }}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head reveal"><div><span className="label">Little moments, big wins</span><h2 style={{ marginTop: 14, marginBottom: 0 }}>Moments from the club. 📸</h2></div>
          <div className="row"><a className="btn" href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener">Follow @{site.instagram}</a><Link className="btn ghost" href="/gallery">See the full gallery</Link></div></div>
        <div className="squares">{(photos.length ? photos.slice(0, 7) : ["swim", "ride", "racket", "aim", "bat", "kick", "run"]).map((p, i) =>
          <Photo key={i} src={photos.length ? p : null} pose={photos.length ? "run" : p} dark={i % 2 === 1} alt="FemRise community moment" className="reveal" style={{ "--d": `${i * 0.05}s` }} />)}</div>
      </div></section>

      <section className="band blush"><div className="wrap center">
        <h2 className="reveal">Every kind of woman plays here.</h2>
        <p className="lede reveal">If you're a woman in Hyderabad who wants to move more and meet new people, there's a spot saved for you.</p>
        <div className="tags reveal">{people.map((t) => <span key={t}>{t}</span>)}</div>
      </div></section>

      <section className="band"><div className="wrap grid2">
        <div className="reveal"><span className="label">FAQ</span><h2 style={{ marginTop: 14 }}>Questions, answered.</h2>
          <div className="note" style={{ marginTop: 24 }}><p className="hand" style={{ margin: "0 0 8px" }}>Still curious?</p><p>Message us on WhatsApp. A real person from the team will reply.</p><a className="btn arrow" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Ask on WhatsApp</a></div></div>
        <div className="reveal" style={{ "--d": ".1s" }}><div className="faq">{faqs.slice(0, 5).map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          <Link className="btn ghost arrow" href="/community#faq" style={{ marginTop: 24 }}>See all {faqs.length} questions</Link></div>
      </div></section>

      <section className="band paper"><div className="wrap grid2">
        <div className="reveal"><span className="label">Collaborate</span><h2 style={{ marginTop: 14 }}>Creators, brands and academies</h2><p className="lede">Influencers who want to play and share, brands that back women in sport, and academies that want new players: let's build something together.</p>
          <Link className="btn ghost arrow" href="/collaborate">Collaboration options</Link></div>
        <div className="panel reveal" style={{ "--d": ".1s" }}><EnquiryForm defaultType="Collaboration" showHandle types={["Collaboration", "Sponsorship", "Academy partnership"]} /></div>
      </div></section>

      <section className="band" id="join"><div className="wrap">
        <div className="reveal"><span className="label">Say hello</span><h2 style={{ marginTop: 14 }}>Let's connect 💌</h2></div>
        <div className="connect reveal">
          <a href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener"><small>Instagram</small><b>@{site.instagram}</b></a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener"><small>WhatsApp</small><b>{site.phone}</b></a>
          <a href={`mailto:${site.email}`}><small>Email</small><b>{site.email}</b></a>
          <div><small>Based in</small><b>{site.city}</b></div>
        </div>
        <div className="row reveal"><Link className="btn arrow" href="/community#join">Join FemRise</Link><Link className="btn ghost" href="/events">Explore upcoming events</Link></div>
      </div></section>
    </>
  );
}
