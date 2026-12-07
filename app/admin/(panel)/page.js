import Link from "next/link";
import { readDb, isUpcoming, seatsTaken } from "@/lib/db";
import { inr, fmtDate } from "@/lib/format";
export default async function Overview() {
  const db = await readDb();
  const conf = db.registrations.filter((r) => r.status === "confirmed");
  const up = db.events.filter(e => e.published && isUpcoming(e)).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <h1>Overview</h1>
      <div className="stats">
        <div><b>{up.length}</b>Upcoming events</div>
        <div><b>{conf.length}</b>Confirmed registrations</div>
        <div><b>{inr(db.registrations.filter(r => r.paymentId || r.offlinePaid).reduce((s, r) => s + (r.amount || 0), 0))}</b>Recorded payments</div>
        <div><b>{db.enquiries.filter((e) => !e.read).length}</b>Unread enquiries</div>
      </div>
      <div className="head"><h2 style={{ fontSize: 26, margin: 0 }}>Upcoming events</h2><Link className="btn" href="/admin/events/new">+ New event</Link></div>
      <div className="tbl"><table><thead><tr><th>Event</th><th>Date</th><th>Seats</th><th></th></tr></thead><tbody>
        {up.map((e) => <tr key={e.id}><td>{e.title}</td><td className="n">{fmtDate(e.date)}</td><td className="n">{seatsTaken(db, e.id)} / {e.capacity}</td><td><Link href={`/admin/events/${e.id}`}>Edit</Link> · <Link href={`/admin/registrations?event=${e.id}`}>Registrations</Link></td></tr>)}
      </tbody></table></div>
      <h2 style={{ fontSize: 26, margin: "32px 0 16px" }}>Latest enquiries</h2>
      <div className="tbl"><table><thead><tr><th>From</th><th>Type</th><th>Message</th></tr></thead><tbody>
        {db.enquiries.slice(0, 5).map((e) => <tr key={e.id}><td>{e.name}</td><td>{e.type}</td><td>{e.message.slice(0, 100)}</td></tr>)}
        {!db.enquiries.length && <tr><td colSpan={3}>No enquiries yet.</td></tr>}
      </tbody></table></div>
    </>
  );
}
