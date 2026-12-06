import Photo from "@/components/Photo";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import { readDb, isUpcoming } from "@/lib/db";
export const metadata = { title: "Events", description: "Upcoming and past women's sports events in Hyderabad. Dates, venues, prices, recaps and photos." };
export const dynamic = "force-dynamic";
export default async function Events({ searchParams }) {
  const { show = "upcoming", sport = "" } = await searchParams;
  const past = show === "past";
  const db = await readDb();
  const sp = (s) => db.sports.find((x) => x.slug === s);
  const inTab = db.events.filter((e) => e.published && (past ? !isUpcoming(e) : isUpcoming(e)));
  const completedSwim = db.programs?.find(p => p.status === "Past" && /swim/i.test(p.title));
  const showProgramme = past && completedSwim && !inTab.some(e => e.id === "swim-program") && (!sport || sport === "swimming");
  const list = inTab.filter((e) => !sport || e.sport === sport).sort((a, b) => (past ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  const swim = db.events.find(e => e.id === "swim-program");
  const count = list.length + Number(Boolean(showProgramme));
  const tabSports = [...new Set(inTab.map((e) => e.sport))].map(sp).filter(Boolean);
  const q = (o) => "?" + new URLSearchParams({ show, sport, ...o }).toString();
  return (
    <section className="band event-index"><div className="wrap">
      <span className="label">The FemRise experience / Hyderabad</span>
      <h1 style={{ margin: "14px 0 10px" }}>{past ? <>Past <em className="accent">events.</em></> : <>Upcoming <em className="accent">events.</em></>}</h1>
      <p className="lede">{past ? "A look back at the sessions, swims and smashes that built the club." : "Coach-led sessions, meetups and programmes. Seats are limited to keep groups small, so book early."}</p>
      <div className="filters event-filter">
        <nav className="seg" aria-label="Upcoming or past"><Link className={past ? "" : "on"} aria-current={!past ? "page" : undefined} href="?show=upcoming">Upcoming</Link><Link className={past ? "on" : ""} aria-current={past ? "page" : undefined} href="?show=past">Past events</Link></nav>
        {(tabSports.length > 1 || !!sport) && <nav className="chips" aria-label="Filter by sport"><Link className={sport ? "" : "on"} href={q({ sport: "" })}>All</Link>{tabSports.map((s) => <Link key={s.slug} className={sport === s.slug ? "on" : ""} href={q({ sport: s.slug })}>{s.name}</Link>)}</nav>}
      </div>
      <div className="event-result-label"><span>{count} {count === 1 ? "experience" : "experiences"}</span><span>{past ? "Club archive" : "Upcoming calendar"}</span></div>
      {count ? <div className={past ? "event-grid archive-list" : "event-grid upcoming-list"}>{list.map((e) => <EventCard key={e.id} e={e} sport={sp(e.sport)} past={past} />)}
        {showProgramme && <article className="ev">
          <Link href="/programs#swimming" aria-label="Swimming programme">
            <Photo src={swim?.gallery?.[0] || completedSwim.image || swim?.image} className={!swim?.gallery?.length && (completedSwim.image || swim?.image) ? "artwork" : ""} pose="swim" alt={completedSwim.title} />
          </Link><div className="b">
          <span className="label">Completed programme</span>
          <h3><Link href="/programs#swimming">{completedSwim.title}</Link></h3>
          <p>{completedSwim.text}</p>
          <Link className="link" href="/programs#swimming">Explore the programme</Link>
        </div></article>}</div>
        : <div className="panel"><h3>{past ? "No past events yet." : "Nothing announced yet."}</h3><p style={{ marginTop: 10 }}>Follow upcoming announcements on Instagram <a href={`https://www.instagram.com/${db.site.instagram}`}>@{db.site.instagram}</a> and WhatsApp first.</p><Link className="link" href={past ? "/events" : "/community#join"}>{past ? "See upcoming events" : "Join the club for updates"}</Link></div>}
    </div></section>
  );
}
