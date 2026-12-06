import Link from "next/link";
import Photo from "@/components/Photo";
import { readDb } from "@/lib/db";
export const metadata = { title: "Gallery", description: "Photos from FemRise events and sessions in Hyderabad." };
export const dynamic = "force-dynamic";
export default async function Gallery({ searchParams }) {
  const { e: filter = "" } = await searchParams;
  const db = await readDb();
  const withPhotos = db.events.filter((e) => (e.published || e.id === "swim-program") && e.gallery?.length);
  const shown = withPhotos.filter((e) => !filter || e.slug === filter);
  const items = shown.flatMap((e) => e.gallery.map((g) => ({ g, e })));
  return (
    <section className="band"><div className="wrap">
      <span className="label">Little moments, big wins</span>
      <div className="head"><h1 style={{ marginTop: 14 }}>Gallery</h1><a className="btn ghost" href={`https://www.instagram.com/${db.site.instagram}`} target="_blank" rel="noopener">More on Instagram</a></div>
      {withPhotos.length > 1 && <div className="row" style={{ marginBottom: 24, fontSize: 14 }}><Link href="/gallery" style={{ fontWeight: filter ? 400 : 700 }}>All</Link>{withPhotos.map((e) => <Link key={e.slug} href={`/gallery?e=${e.slug}`} style={{ fontWeight: filter === e.slug ? 700 : 400 }}>{e.title}</Link>)}</div>}
      {items.length ? <div className="gallery">{items.map(({ g, e }) => <Link key={g} href={e.id === "swim-program" ? "/programs" : `/events/${e.slug}`}><Photo src={g} alt={e.title} /></Link>)}</div>
        : <><p className="lede">Our favourite moments from the club will appear here as photos become available.</p><Link className="btn" href="/events?show=past">Explore past events</Link></>}
    </div></section>
  );
}
