import Link from "next/link";
import { readDb, isUpcoming, seatsTaken } from "@/lib/db";
import { inr, fmtDate } from "@/lib/format";
export default async function AdminEvents() {
  const db = await readDb();
  const list = [...db.events].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <div className="head"><h1 style={{ margin: 0 }}>Events</h1><Link className="btn" href="/admin/events/new">+ New event</Link></div>
      <div className="tbl"><table><thead><tr><th>Title</th><th>Date</th><th>Venue</th><th>Price</th><th>Seats</th><th>Status</th><th></th></tr></thead><tbody>
        {list.map((e) => <tr key={e.id}>
          <td><b>{e.title}</b><br /><small>{isUpcoming(e) ? "Upcoming" : "Past"} · {e.gallery?.length || 0} photos</small></td>
          <td className="n">{fmtDate(e.date)}</td><td>{e.venue}</td><td className="n">{inr(e.price)}</td><td className="n">{seatsTaken(db, e.id)}/{e.capacity}</td>
          <td><span className={`st ${e.published ? "published" : "draft"}`}>{e.archived ? "Archived" : e.id === "swim-program" ? "Program" : e.published ? "Live" : "Draft"}</span></td>
          <td className="n"><Link href={`/admin/events/${e.id}`}>Edit</Link> · {e.id === "swim-program" ? <Link href="/programs">View program</Link> : e.published ? <Link href={`/events/${e.slug}`}>View</Link> : <Link href={`/admin/events/${e.id}/preview`}>Preview</Link>}</td>
        </tr>)}
      </tbody></table></div>
    </>
  );
}
