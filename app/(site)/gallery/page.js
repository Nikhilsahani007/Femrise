import Link from "next/link";
import { readDb } from "@/lib/db";
import GalleryViewer from "@/components/GalleryViewer";
export const metadata={title:"Gallery",description:"Real moments from FemRise events and programmes in Hyderabad."};
export const dynamic="force-dynamic";
export default async function Gallery({searchParams}){
 const {e:filter=""}=await searchParams;
 const db=await readDb();
 const groups=db.events.filter(e=>(e.published || e.id==="swim-program") && e.gallery?.length);
 const shown=groups.filter(e=>!filter || e.slug===filter);
 const items=shown.flatMap(e=>e.gallery.map((src,i)=>({src,title:e.title,alt:e.title+" — photo "+(i+1),href:e.id==="swim-program"?"/programs":"/events/"+e.slug})));
 return <>
 <section className="editorial-intro"><div className="wrap"><span className="label">The club archive / Real moments</span><div className="editorial-heading"><h1>A club in <em className="accent">motion.</em></h1><p className="lede">A glimpse into the sessions, friendships and little victories that make FemRise. Only selected photographs are shared.</p></div></div></section>
 <section className="band gallery-index"><div className="wrap"><div className="head"><nav className="chips" aria-label="Filter gallery"><Link className={!filter?"on":""} href="/gallery">All</Link>{groups.map(e=><Link className={filter===e.slug?"on":""} key={e.slug} href={"/gallery?e="+e.slug}>{e.title}</Link>)}</nav><a className="link" href={"https://www.instagram.com/"+db.site.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a></div>{items.length?<GalleryViewer key={filter} items={items}/>:<div className="panel"><p>No photographs available for this selection.</p><Link className="link" href="/gallery">View all photos</Link></div>}</div></section></>;
}
