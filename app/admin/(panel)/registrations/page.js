import { readDb } from "@/lib/db";
import { setRegistrationStatus } from "@/lib/actions";
import { inr } from "@/lib/format";
export default async function Registrations({ searchParams }) {
  const { event = "" } = await searchParams;
  const db = await readDb();
  const list = db.registrations.filter((r) => !event || r.eventId === event).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const csv = "data:text/csv;charset=utf-8," + encodeURIComponent(["Event,Name,Email,Phone,Age,Experience,Status,Amount,Date", ...list.map((r) => [r.eventTitle, r.name, r.email, r.phone, r.age, r.experience, r.status, r.amount, r.createdAt].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))].join("\n"));
  return (
    <>
      <div className="head"><h1 style={{ margin: 0 }}>Registrations</h1><a className="btn ghost" href={csv} download="femrise-registrations.csv">Export CSV</a></div>
      <form className="row" style={{ marginBottom: 16 }}><select name="event" defaultValue={event} style={{ padding: 10 }}><option value="">All events</option>{db.events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}</select><button className="btn ghost">Filter</button></form>
      <div className="tbl"><table><thead><tr><th>Name</th><th>Contact</th><th>Event</th><th>Experience</th><th>Amount</th><th>Status</th><th>Change</th></tr></thead><tbody>
        {list.map((r) => <tr key={r.id}>
          <td><b>{r.name}</b>{r.age ? `, ${r.age}` : ""}{r.notes && <><br /><small>{r.notes}</small></>}</td>
          <td>{r.email}<br /><a href={`https://wa.me/${r.phone.replace(/\D/g, "")}`} target="_blank">{r.phone}</a></td>
          <td>{r.eventTitle}<br /><small>{new Date(r.createdAt).toLocaleString("en-IN")}</small></td><td>{r.experience}</td><td className="n">{inr(r.amount)}</td>
          <td><span className={`st ${r.status}`}>{r.status}</span></td>
          <td><form action={setRegistrationStatus} className="row"><input type="hidden" name="id" value={r.id} /><select name="status" defaultValue={r.status}><option>pending</option><option>confirmed</option><option>cancelled</option><option>failed</option></select><button className="linkbtn">Save</button></form></td>
        </tr>)}
        {!list.length && <tr><td colSpan={7}>No registrations yet.</td></tr>}
      </tbody></table></div>
    </>
  );
}
