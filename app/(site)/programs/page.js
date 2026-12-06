import Link from "next/link";
import Photo from "@/components/Photo";
import { readDb } from "@/lib/db";
export const metadata = { title: "Programs", description: "FemRise multi-week programmes: swimming for adults and taekwondo for schools." };
export const dynamic = "force-dynamic";
export default async function Programs() {
  const { programs } = await readDb();
  return (
    <>
      <section className="band"><div className="wrap"><span className="label">Programs</span><div className="head"><h1 style={{ marginTop: 14 }}>Go further.</h1><p className="lede" style={{ maxWidth: 520 }}>Multi-week, coached programmes for members who want to really learn a sport, plus outreach for schools.</p></div></div></section>
      {programs.map((p, i) => (
        <section key={p.title} className={`band ${i % 2 ? "paper" : ""}`} style={{ paddingTop: i ? undefined : 0 }}><div className="wrap grid2" style={{ alignItems: "center" }}>
          <Photo src={p.image} pose={i ? "kick" : "swim"} dark={i % 2 === 1} alt={p.title} style={{ aspectRatio: "4/3", order: i % 2 }} />
          <div><span className="badge">{p.status}</span><h2 style={{ marginTop: 14 }}>{p.title}</h2><p className="lede">{p.text}</p><Link className="btn" href={i ? "/collaborate" : "/events?show=past&sport=swimming"}>{i ? "Bring it to your school" : "Explore past swim sessions"}</Link></div>
        </div></section>
      ))}
    </>
  );
}
