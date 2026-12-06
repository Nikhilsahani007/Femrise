import Link from "next/link";
import Photo from "@/components/Photo";
import { readDb } from "@/lib/db";
export const metadata = { title: "About", description: "Why FemRise started, our mission and the people behind Hyderabad's women's sports club." };
export const dynamic = "force-dynamic";
export default async function About() {
  const { site, events } = await readDb();
  const founders = (site.founders || []).filter(f=>f.name && !/founder name|to be supplied/i.test(f.name+" "+f.bio));
  return (
    <>
      <section className="band"><div className="wrap grid2" style={{ alignItems: "end" }}>
        <div><span className="label">About FemRise</span><h1 style={{ marginTop: 14 }}>Sport is for <em className="accent">every woman.</em></h1></div>
        <p className="lede">{site.intro}</p>
      </div></section>
      <Photo src={site.aboutImage || events.find(e=>e.published && e.gallery?.length)?.gallery[0]} pose="run" alt="FemRise members" style={{ height: "min(60vh,560px)" }} />
      <section className="band"><div className="wrap grid2">
        <div><span className="label">Why we started</span><h2 style={{ marginTop: 12 }}>It started with no one to go with.</h2></div>
        <div><p className="lede">{site.story}</p></div>
      </div></section>
      <section className="band redband"><div className="wrap grid2">
        <div><span className="label">Mission</span><h2 style={{ marginTop: 12 }}>{site.mission}</h2></div>
        <div><span className="label">Vision</span><h2 style={{ marginTop: 12 }}>{site.vision}</h2></div>
      </div></section>
      <section className="band"><div className="wrap">
        <span className="label">What makes us different</span><h2 style={{ marginTop: 12, marginBottom: 30 }}>Our name, our promise</h2>
        <div className="grid3">
          <div className="reveal"><h3>Fem</h3><p>Made by women, for women. Every venue, coach and format is chosen so you feel at ease.</p></div>
          <div className="reveal"><h3>Rise</h3><p>Rising to a challenge you never thought you'd try, and getting a little better each session.</p></div>
          <div className="reveal"><h3>Club</h3><p>Not a one-off class. A team that remembers your name and saves you a spot.</p></div>
        </div>
      </div></section>
      {founders.length > 0 && <section className="band paper"><div className="wrap">
        <span className="label">Founders</span><h2 style={{ marginTop: 12, marginBottom: 30 }}>The people behind FemRise</h2>
        <div className="grid3">{founders.map((f, i) => <div key={i} className="reveal">{f.photo && <Photo src={f.photo} pose="run" dark={i % 2 === 1} alt={f.name} style={{ aspectRatio: "4/5", marginBottom: 16 }} />}<h3>{f.name}</h3><p className="label" style={{ margin: "8px 0" }}>{f.role}</p><p>{f.bio}</p></div>)}</div>
      </div></section>}
      <section className="band"><div className="wrap row" style={{ justifyContent: "space-between" }}><h2 style={{ margin: 0 }}>Come play with us.</h2><Link className="btn" href="/events">See upcoming events</Link></div></section>
    </>
  );
}
