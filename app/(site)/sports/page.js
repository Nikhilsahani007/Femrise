import Link from "next/link";
import Photo from "@/components/Photo";
import { readDb } from "@/lib/db";
export const metadata = { title: "Sports & Activities", description: "Swimming, horse riding, badminton, shooting, pickleball, cricket and martial arts for women in Hyderabad." };
export const dynamic = "force-dynamic";
export default async function Sports() {
  const { sports, events } = await readDb();
  return (
    <section className="band sport-index"><div className="wrap">
      <span className="label">Sports & activities</span>
      <div className="head"><h1 style={{ marginTop: 14 }}>Find your sport.</h1><p className="lede" style={{ maxWidth: 520 }}>Beginner-friendly, coach-led and women-only. We add new sports every season based on what members ask for.</p></div>
      <div className="grid3 sport-catalogue">
        {sports.map((s, i) => (
          <Link key={s.slug} href={`/sports/${s.slug}`} style={{ textDecoration: "none" }} className="reveal sport-tile">
            <Photo src={s.image || events.find(e=>e.published && e.sport===s.slug && e.gallery?.length)?.gallery[0]} sport={s.slug} pose={s.pose} dark={i % 2 === 1} alt={s.name} style={{ aspectRatio: "4/3", marginBottom: 16 }} />
            <span className="label">Sport {String(i+1).padStart(2,"0")}</span><h3>{s.name} {!s.active && <span className="badge">Coming soon</span>}</h3>
            <p style={{ color: "var(--mute)", marginTop: 8 }}>{s.blurb}</p><span className="link">Explore sport ↗</span>
          </Link>
        ))}
        <div className="panel reveal" style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}><h3>Other sports we introduce in the future</h3><p style={{ marginTop: 10 }}>Want archery, climbing or tennis next? Tell us.</p><Link className="btn ghost" href="/contact">Suggest a sport</Link></div>
      </div>
    </div></section>
  );
}
