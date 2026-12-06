import Link from "next/link";
import Photo from "@/components/Photo";
import { readDb } from "@/lib/db";
import { inr, fmtTime, programId } from "@/lib/format";
export const metadata = { title: "Programmes", description: "FemRise training programmes: a one-month beginner swimming programme and taekwondo for schools." };
export const dynamic = "force-dynamic";
export default async function Programs() {
 const { programs = [], events } = await readDb();
 const swim = events.find(e=>e.id==="swim-program");
 return <>
 <section className="editorial-intro"><div className="wrap"><span className="label">Training / Beyond the meetup</span><div className="editorial-heading"><h1>Go further. <em className="accent">Grow stronger.</em></h1><p className="lede">Structured training, new skills and confidence at your own pace.</p></div></div></section>
 {programs.map((p,i)=>{const swimming=/swim/i.test(p.title);const isSwim=swimming && swim;return <section id={programId(p.title)} key={p.title} className={`band program-editorial ${i%2?"paper":""}`}><div className="wrap">
 <div className="grid2 program-main">
 <Photo className={isSwim && (p.image || swim.image)?"artwork":""} src={p.image || (isSwim?swim.image:undefined)} pose={i?"kick":"swim"} alt={p.title}/>
 <div><span className="label">{isSwim?"Completed programme":p.status}</span><h2>{isSwim?swim.title:p.title}</h2><p className="lede">{p.text}</p>{isSwim?<><p>{swim.description?.split("\n\n")[0]}</p><div className="program-facts"><div><small>Duration</small><b>One month</b></div><div><small>Timing</small><b>{fmtTime(swim.start)} – {fmtTime(swim.end)}</b></div><div><small>Programme fee</small><b>{inr(swim.price)}</b></div></div><p>{swim.venue} {swim.venueLink && <a href={swim.venueLink} target="_blank" rel="noopener noreferrer">View location</a>}</p><Link className="btn" href="/community#join">Hear about future programmes</Link></>:<Link className="btn" href="/collaborate">Bring it to your school</Link>}</div>
 </div>
 {isSwim && <><h3 className="program-subhead">What the programme covers</h3><ul className="incl">{swim.inclusions?.map(s=><li key={s}>{s}</li>)}</ul>{swim.gallery?.length>0?<div className="program-photos"><h3>From our swimming programme</h3><div className="gallery editorial-gallery">{swim.gallery.map((src,j)=><figure key={src+"-"+j}><img src={src} alt={"One-month swimming programme — photo "+(j+1)} loading="lazy"/></figure>)}</div><p className="privacy-note">The pictures above are from our one-month swimming program. I’m unable to share more pictures due to privacy concerns.</p></div>:<p className="privacy-note">Only selected photographs will be shared due to privacy concerns.</p>}</>}
 </div></section>})}
 </>;
}
