import { publicContact } from "@/lib/contact";
import Link from "next/link";
import Photo from "@/components/Photo";
import RailNav from "@/components/RailNav";
import { readDb, isUpcoming, isOpen } from "@/lib/db";
import { fmtDate, fmtTime, inr, programId } from "@/lib/format";


const steps = [["Pick a session", "Browse upcoming events and choose a sport that feels like you."], ["Register and pay", "Two minutes online. Seats are limited to keep groups small."], ["Join the group", "Follow the event instructions and look out for details from the team."], ["Show up and play", "Bring your energy. We’ll help you feel at home."]];
const trust = [["Beginner first", "Beginner-friendly sessions and guidance"], ["Women only", "Women-only spaces, female coaches wherever possible"], ["Know before you go", "Inclusions are listed with every experience"], ["Small groups", "Capped entries so nobody gets lost"]];

// Sets the last sentence of an (admin-editable) headline in italics.
function Title({ text }) {
  const i = text.lastIndexOf(". ");
  return i < 0 ? text : <>{text.slice(0, i + 1)} <em>{text.slice(i + 2)}</em></>;
}
const intro = (e) => (e.description || "").split(/\n\s*\n/)[0];
const Story = ({ e, sport, lead }) => (
  <Link href={`/events/${e.slug}`} className="story reveal">
    <Photo src={e.gallery?.[0] || e.image} className={!e.gallery?.[0] && e.image ? "artwork" : ""} sport={e.sport} pose={sport?.pose} alt={e.title} dark={lead} />
    <span className="label">{sport?.name} · {fmtDate(e.date, { day: "numeric", month: "long", year: "numeric" })}</span>
    <h3>{e.title}</h3>{(e.recap || intro(e)) && <p className={lead ? "" : "clamp2"}>{e.recap || intro(e)}</p>}
  </Link>
);

export default async function Home() {
  const db = await readDb();
  const { site, sports } = db;
  const { whatsapp } = publicContact(site);
  const events = db.events.filter((e) => e.published).sort((a, b) => a.date.localeCompare(b.date));
  const next = events.find(isOpen);
  const past = events.filter((e) => !isUpcoming(e)).reverse();
  const sp = (slug) => sports.find((s) => s.slug === slug);
  const active = sports.filter((s) => s.active);

  return (
    <>
      <section className="campaign-hero">
        <div className="campaign-copy">
          <span className="label">Hyderabad / A women’s sports club</span>
          <h1 data-motion-title><Title text={!site.heroTitle || /^Driven by sports?\. United by women\.?$/i.test(site.heroTitle.trim()) ? "Driven by Sport. United by Women." : site.heroTitle} /></h1>
          <p className="lede">{site.heroText}</p>
          <div className="row"><Link className="btn" href="/events">Find a session <span aria-hidden="true">↗</span></Link><Link className="link" href="/community#join">Join the club</Link></div>
        </div>
        <div className="campaign-media" data-motion-hero>
          <Photo src={site.campaignImage || "/sport/swimming.webp"} alt={site.campaignImage ? "FemRise sports campaign" : "A swimmer mid-stroke in a sunlit pool"} priority />
        </div>
      </section>
      <div className="home-values"><span>Women only</span><span>All experience levels</span><span>Sport without judgement</span><span>Made for community</span></div>

      {next && <section className="band paper"><div className="wrap">
        <div className="head"><div><span className="label">Next up</span><h2 style={{ marginTop: 12, marginBottom: 0 }}>Save your <em>spot.</em></h2></div><Link className="link" href="/events">All events</Link></div>
        <article className="feature reveal">
          <Link href={`/events/${next.slug}`} tabIndex={-1} aria-hidden="true" style={{ display: "grid" }}><Photo className={next.image || next.gallery?.[0] ? "artwork" : ""} src={next.image || next.gallery?.[0]} sport={next.sport} pose={sp(next.sport)?.pose} alt={next.title} /></Link>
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
            <div className="row" style={{ marginTop: 6 }}><Link className="btn" href={`/events/${next.slug}#register`} data-track="register_click" data-track-label={next.title}>Register</Link><Link className="link" href={`/events/${next.slug}`}>Event details</Link></div>
          </div>
        </article>
      </div></section>}
      {!next && <section className="band paper"><div className="wrap next-empty reveal">
        <span className="label">Next up</span>
        <h2 style={{ marginTop: 12 }}>New sessions are <em>on the way.</em></h2>
        <p className="lede">We announce every event in the FemRise community first. Join to hear about the next one before it opens.</p>
        <div className="row" style={{ justifyContent: "center" }}><Link className="btn" href="/community#join">Join the community</Link>{whatsapp && <a className="link" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hi FemRise! When is the next event?")}`} target="_blank" rel="noopener">Ask on WhatsApp</a>}</div>
      </div></section>}

      <section className="band manifesto"><div className="wrap reveal"><span className="label">Our reason to play</span><p className="big">Sport is for every woman. <em>So is belonging.</em></p><p className="lede" style={{margin:"0 auto 28px"}}>{site.intro}</p><Link href="/about" className="link">Discover our story</Link></div></section>
      <section className="band"><div className="wrap">
        <div className="head"><div><span className="label">Explore</span><h2 style={{ marginTop: 12, marginBottom: 0 }}>Pick your <em>sport.</em></h2></div><div className="row" style={{ alignItems: "center", gap: 20 }}><RailNav target="sports-rail" /><Link className="link" href="/sports">All sports</Link></div></div>
        <div className="rail" id="sports-rail">
          {active.map((s, i) => <Link key={s.slug} href={`/sports/${s.slug}`} className="sport reveal"><Photo src={s.image || past.find(e => e.sport === s.slug && e.gallery?.length)?.gallery[0]} sport={s.slug} pose={s.pose} alt={s.name} dark={i % 2 === 1} /><small>{String(i + 1).padStart(2, "0")}</small><span>{s.name}</span></Link>)}
        </div>
      </div></section>

      <section className="band dark"><div className="wrap start">
        <div className="reveal"><span className="label">Start here</span><h2 style={{ margin: "14px 0 20px" }}>New to sport? <em>Perfect.</em></h2>
          <p className="lede">Coming alone or trying sport for the first time? You’re welcome here. Start at your own pace, meet new people and enjoy moving together.</p>
          <Link className="btn light" href="/events" style={{ marginTop: 12 }}>Find your first session</Link></div>
        <ol className="reveal">{steps.map(([t, d]) => <li key={t}><div><b>{t}</b><p style={{ margin: 0 }}>{d}</p></div></li>)}</ol>
      </div></section>

      {past.length > 0 && <section className="band"><div className="wrap">
        <div className="head"><div><span className="label">The FemRise Journal</span><h2 style={{ marginTop: 12, marginBottom: 0 }}>Moments that <em>matter.</em></h2></div><Link className="link" href="/events?show=past">All past events</Link></div>
        <div className="journal">
          <Story e={past[0]} sport={sp(past[0].sport)} lead />
          {past.length > 1 && <div className="side">{past.slice(1, 3).map((e) => <Story key={e.id} e={e} sport={sp(e.sport)} />)}</div>}
        </div>
      </div></section>}

      {(site.testimonials?.length > 0 || Number(site.memberCount) > 0) && <section className="band"><div className="wrap">
        <span className="label">In their words</span>
        <h2 style={{ marginTop: 12 }}>From the <em>club.</em></h2>
        {Number(site.memberCount) > 0 && <p className="club-count"><b>{Number(site.memberCount).toLocaleString("en-IN")}+</b> women have played with FemRise.</p>}
        {site.testimonials?.length > 0 && <div className="voices">{site.testimonials.map((t) => <figure key={t.name + t.quote.slice(0, 10)} className="reveal"><blockquote>“{t.quote}”</blockquote><figcaption>{t.photo && <img src={t.photo} alt="" loading="lazy" />}<span><b>{t.name}</b>{t.detail}</span></figcaption></figure>)}</div>}
      </div></section>}

      <section className="band tight"><div className="wrap trust">{trust.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}</div></section>

      {db.programs?.length > 0 && <section className="band paper"><div className="wrap"><div className="head"><div><span className="label">Beyond the meetup</span><h2>Train with <em>purpose.</em></h2></div><Link className="link" href="/programs">All programmes</Link></div><div className="grid2">{db.programs.map((program,i)=> <article key={program.title} className="home-program"><Photo className={program.image || (i===0 && db.events.find(e=>e.id==="swim-program")?.image) ? "artwork" : ""} src={program.image || (i===0 ? db.events.find(e=>e.id==="swim-program")?.image : undefined)} pose={i===0?"swim":"kick"} alt={program.title} /><div><span className="label">{program.status}</span><h3>{program.title}</h3><p>{program.text}</p><Link className="link" href={`/programs#${programId(program.title)}`}>Explore programme</Link></div></article>)}</div></div></section>}
      {past.some(e=>e.gallery?.length) && <section className="band"><div className="wrap"><div className="head"><div><span className="label">Through our lens</span><h2>A club in <em>motion.</em></h2></div><Link className="link" href="/gallery">View gallery</Link></div><div className="home-gallery">{past.flatMap(e=>(e.gallery||[]).map((src,i)=>({src,e,i}))).slice(0,4).map(({src,e,i})=><Link key={e.id+"-"+i} href={`/gallery?e=${e.slug}`}><Photo src={src} alt={e.title}/></Link>)}</div></div></section>}
      <section className="band paper"><div className="wrap home-collab"><div><span className="label">Build with us</span><h3>Create with FemRise.</h3></div><Link className="link" href="/collaborate">For influencers and creators</Link></div></section>

      <section className="closing" id="join">
        <Photo pose="racket" dark alt="" />
        <div className="in">
          <span className="label">Play with us</span>
          <h2>Your team is <em>waiting.</em></h2>
          <p className="lede">Join the FemRise community for first access to events, programmes and members-only meetups.</p>
          <div className="row" style={{ justifyContent: "center" }}><Link className="btn light" href="/community#join">Join FemRise</Link>{whatsapp && <a className="btn line" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">Ask on WhatsApp</a>}</div>
        </div>
      </section>
    </>
  );
}
