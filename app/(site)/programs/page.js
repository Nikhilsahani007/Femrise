import Link from "next/link";
import Photo from "@/components/Photo";
import { readDb } from "@/lib/db";
export const metadata = { title: "Programs", description: "FemRise multi-week programmes: swimming for adults and taekwondo for schools." };
export const dynamic = "force-dynamic";
export default async function Programs() {
  const { programs, events } = await readDb();
  const swim = events.find(e => e.id === "swim-program");
  return (
    <>
      <section className="band"><div className="wrap"><span className="label">Programs</span><div className="head"><h1 style={{ marginTop: 14 }}>Go further.</h1><p className="lede" style={{ maxWidth: 520 }}>Multi-week, coached programmes for members who want to really learn a sport, plus outreach for schools.</p></div></div></section>
      {programs.map((p, i) => (
        <section key={p.title} className={`band ${i % 2 ? "paper" : ""}`} style={{ paddingTop: i ? undefined : 0 }}><div className="wrap grid2" style={{ alignItems: "center" }}>
          <Photo className={i === 0 && (p.image || swim?.image) ? "artwork" : ""} src={p.image || (i === 0 ? swim?.image : undefined)} pose={i ? "kick" : "swim"} dark={i % 2 === 1} alt={p.title} style={{ aspectRatio: "4/3", order: i % 2 }} />
          <div><span className="badge">{p.status}</span><h2 style={{ marginTop: 14 }}>{p.title}</h2><p className="lede">{p.text}</p>{i === 0 && swim ? <><h3 style={{marginTop:20}}>{swim.title}</h3><p>{swim.description?.split("\n\n")[0]}</p><p><strong>Duration:</strong> One month · <strong>Timing:</strong> 6 AM – 7 AM</p><p><strong>Fee:</strong> ₹6,500 for the complete programme</p><p><strong>Venue:</strong> {swim.venue} <a href={swim.venueLink} target="_blank" rel="noopener noreferrer">View location</a></p><ul className="incl">{swim.inclusions?.map(s => <li key={s}>{s}</li>)}</ul>{swim.gallery?.length > 0 ? <><div className="gallery" style={{marginTop:24}}>{swim.gallery.map(src => <Photo key={src} src={src} alt="One-month swimming programme" />)}</div><p style={{marginTop:16}}>The pictures above are from our one-month swimming program. I’m unable to share more pictures due to privacy concerns.</p><Link className="link" href="/gallery?e=beginner-swim-program">View programme photos</Link></> : <p>Only selected photographs will be shared due to privacy concerns.</p>}<div style={{marginTop:20}}><Link className="btn" href="/community#join">Hear about future programmes</Link></div></> : <Link className="btn" href={i ? "/collaborate" : "/community#join"}>{i ? "Bring it to your school" : "Hear about future programmes"}</Link>}</div>
        </div></section>
      ))}
    </>
  );
}
