import Link from "next/link";
import EventCard from "@/components/EventCard";
import { readDb, isUpcoming } from "@/lib/db";
export const metadata = { title: "Events", description: "Upcoming women's sports events and sessions in Hyderabad. Dates, venues, prices and registration." };
export const dynamic = "force-dynamic";
export default async function Events({ searchParams }) {
  const { show = "upcoming", sport = "" } = await searchParams;
  const db = await readDb();
  const sp = (s) => db.sports.find((x) => x.slug === s);
  let list = db.events.filter((e) => e.published && (show === "past" ? !isUpcoming(e) : isUpcoming(e)));
  if (sport) list = list.filter((e) => e.sport === sport);
  list.sort((a, b) => (show === "past" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  const q = (o) => "?" + new URLSearchParams({ show, sport, ...o }).toString();
  return (
    <section className="band"><div className="wrap">
      <span className="label">Hyderabad · Women only</span>
      <div className="head"><h1 style={{ marginTop: 14 }}>What's on.</h1><p className="lede" style={{ maxWidth: 520 }}>Coach-led sessions, meetups and programmes. Seats are limited to keep groups small, so book early.</p></div>
      <div className="row" style={{ marginBottom: 28, justifyContent: "space-between" }}>
        <div className="row"><Link className={`btn ${show === "upcoming" ? "" : "ghost"}`} href={q({ show: "upcoming" })}>Upcoming</Link><Link className={`btn ${show === "past" ? "" : "ghost"}`} href={q({ show: "past" })}>Past events</Link></div>
        <div className="row" style={{ fontSize: 14 }}><Link href={q({ sport: "" })} style={{ fontWeight: sport ? 400 : 700 }}>All sports</Link>{db.sports.map((s) => <Link key={s.slug} href={q({ sport: s.slug })} style={{ fontWeight: sport === s.slug ? 700 : 400 }}>{s.name}</Link>)}</div>
      </div>
      {list.length ? <div className="grid3">{list.map((e) => <EventCard key={e.id} e={e} sport={sp(e.sport)} past={show === "past"} />)}</div> : <div className="panel"><h3>Nothing here yet.</h3><p style={{ marginTop: 10 }}>New events are announced on Instagram and WhatsApp first.</p></div>}
    </div></section>
  );
}
