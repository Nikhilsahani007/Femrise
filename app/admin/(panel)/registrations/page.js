import { isUpcoming, readDb } from "@/lib/db";
import { addOrganizerBooking, setAttendance, setRegistrationStatus } from "@/lib/actions";
import { inr } from "@/lib/format";
export default async function Registrations({ searchParams }) {
  const { event = "", q = "", issue } = await searchParams;
  const db = await readDb();
  const query = String(q).trim().toLowerCase();
  const payment = r => r.paymentId ? "Paid online" : r.offlinePaid ? "Collected offline" : r.amount ? "No payment recorded" : "Free";
  const list = db.registrations.filter((r) => !event || r.eventId === event).filter(r => [r.name, r.email, r.phone].some(v => String(v || "").toLowerCase().includes(query))).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const csv = "data:text/csv;charset=utf-8," + encodeURIComponent(["Event,Name,Email,Phone,Age,Experience,Status,Fee,Payment,Checked in,Date", ...list.map((r) => [r.eventTitle, r.name, r.email, r.phone, r.age, r.experience, r.status, r.amount, payment(r), r.checkedIn ? "Yes" : "No", r.createdAt].map((v) => `"${String(v ?? "").replace(/^(?=[=+@\-\t\r])/, "'").replace(/"/g, '""')}"`).join(","))].join("\n"));
  return (
    <>
      <div className="head"><h1 style={{ margin: 0 }}>Registrations</h1><a className="btn ghost" href={csv} download="femrise-registrations.csv">Export CSV</a></div>
      {issue && <p role="alert">{issue === "contact" ? "Enter a name, valid email and phone number." : issue === "duplicate" ? "This attendee already has an active booking." : "There is no available seat to restore this registration."}</p>}
      <details className="panel" style={{ marginBottom: 16 }}><summary>Add a confirmed booking</summary>
        <form className="f" action={addOrganizerBooking}>
          <label>Event<select name="eventId" required defaultValue=""><option value="" disabled>Select an upcoming event</option>{db.events.filter(e => e.published && isUpcoming(e)).map(e => <option key={e.id} value={e.id}>{e.title}</option>)}</select></label>
          <label>Name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label><label>Phone<input name="phone" type="tel" required /></label>
          <label className="check"><input type="checkbox" name="collected" /> Full event fee already collected offline</label>
          <button className="btn">Add booking</button>
        </form>
      </details>
      <form className="row" style={{ marginBottom: 16 }}><input name="q" aria-label="Search attendees" placeholder="Name, email or phone" defaultValue={q} /><select aria-label="Filter by event" name="event" defaultValue={event} style={{ padding: 10 }}><option value="">All events</option>{db.events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}</select><button className="btn ghost">Filter</button></form>
      <div className="tbl"><table><thead><tr><th>Name</th><th>Contact</th><th>Event</th><th>Experience</th><th>Fee / payment</th><th>Attendance</th><th>Status</th><th>Change</th></tr></thead><tbody>
        {list.map((r) => <tr key={r.id}>
          <td><b>{r.name}</b>{r.age ? `, ${r.age}` : ""}{r.notes && <><br /><small>{r.notes}</small></>}</td>
          <td>{r.email}<br /><a href={`https://wa.me/${r.phone.replace(/\D/g, "")}`} target="_blank">{r.phone}</a></td>
          <td>{r.eventTitle}<br /><small>{new Date(r.createdAt).toLocaleString("en-IN")}</small></td><td>{r.experience}</td><td className="n">{inr(r.amount)}<br /><small>{payment(r)}</small></td>
          <td>{r.status === "confirmed" ? <form action={setAttendance}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="attended" value={r.checkedIn ? "no" : "yes"} /><button className="linkbtn">{r.checkedIn ? "Undo check-in" : "Check in"}</button></form> : "—"}</td>
          <td><span className={`st ${r.status}`}>{r.status}</span></td>
          <td><form action={setRegistrationStatus} className="row"><input type="hidden" name="id" value={r.id} /><select name="status" defaultValue={r.status}><option>pending</option><option>confirmed</option><option>cancelled</option><option>failed</option></select><button className="linkbtn">Save</button></form></td>
        </tr>)}
        {!list.length && <tr><td colSpan={8}>No matching registrations.</td></tr>}
      </tbody></table></div>
    </>
  );
}
