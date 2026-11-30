import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import EventCard from "@/components/EventCard";
import { readDb, isUpcoming } from "@/lib/db";
export const dynamic = "force-dynamic";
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
        <Photo src={s.image} pose={s.pose} alt={s.name} priority />
      </section>
      <section className="band"><div className="wrap grid3">
        <div><h3>Who it's for</h3><p>Complete beginners and women returning after a break. No fitness test, no judgement.</p></div>
        <div><h3>What to expect</h3><p>Warm-up, coached basics in small groups, then friendly play. Sessions run 1.5–2 hours.</p></div>
        <div><h3>What to bring</h3><p>Comfortable sportswear, water and a friend if you like. Equipment is included.</p></div>
      </div></section>
      <section className="band redband" id="sessions"><div className="wrap">
        <h2>Upcoming {s.name.toLowerCase()} sessions</h2>
        {evs.length ? <div className="grid3" style={{ marginTop: 24 }}>{evs.map((e) => <EventCard key={e.id} e={e} sport={s} />)}</div> : <p className="lede">No sessions scheduled right now. Message us on WhatsApp to hear first when one opens.</p>}
      </div></section>
    </>
  );
}
