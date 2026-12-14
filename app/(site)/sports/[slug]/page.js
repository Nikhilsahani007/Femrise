import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import EventCard from "@/components/EventCard";
import { readDb, isUpcoming } from "@/lib/db";
// Pages are built on first visit and then cached (see revalidate in the site layout).
export async function generateStaticParams() { return []; }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = (await readDb()).sports.find((x) => x.slug === slug);
  return s ? { title: `${s.name} for women in Hyderabad`, description: s.blurb } : {};
}
export default async function Sport({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const s = db.sports.find((x) => x.slug === slug);
  if (!s) notFound();
  const evs = db.events.filter((e) => e.published && e.sport === slug && isUpcoming(e)).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <section className="hero" style={{ minHeight: "min(70vh,640px)" }}>
        <div className="copy"><Link href="/sports" className="label" style={{ textDecoration: "none" }}>← All sports</Link><h1>{s.name}</h1><p className="lede">{s.blurb}</p>
          <div className="row"><Link className="btn" href="#sessions">Upcoming sessions</Link></div></div>
        <Photo src={s.image || db.events.find(e=>e.published && e.sport===slug && e.gallery?.length)?.gallery[0]} sport={s.slug} pose={s.pose} alt={s.name} priority />
      </section>
      <section className="band"><div className="wrap grid3">
        <div><h3>Who it's for</h3><p>Complete beginners and women returning after a break. No fitness test, no judgement.</p></div>
        <div><h3>What to expect</h3><p>Each experience has its own format, timing and inclusions. Check the event details before booking.</p></div>
        <div><h3>What to bring</h3><p>Comfortable sportswear, water and any kit listed in the event details.</p></div>
      </div></section>
      <section className="band paper" id="sessions"><div className="wrap">
        <h2>Upcoming {s.name.toLowerCase()} sessions</h2>
        {evs.length ? <div className="grid3" style={{ marginTop: 24 }}>{evs.map((e) => <EventCard key={e.id} e={e} sport={s} />)}</div> : <div className="panel"><p className="lede">No sessions scheduled right now. Join the club to hear about future experiences.</p><Link className="btn" href="/community#join">Join the club</Link></div>}
      </div></section>
      {db.events.some(e=>e.published && e.sport===slug && !isUpcoming(e)) && <section className="band"><div className="wrap"><h2>From the archive.</h2><div className="grid3 event-grid">{db.events.filter(e=>e.published && e.sport===slug && !isUpcoming(e)).map(e=><EventCard key={e.id} e={e} sport={s} past />)}</div></div></section>}
    </>
  );
}
