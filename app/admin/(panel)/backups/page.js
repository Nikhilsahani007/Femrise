import { listBackups } from "@/lib/db";
export const metadata = { title: "Backups" };
export default async function Backups() {
  const days = await listBackups();
  return (
    <>
      <h1>Backups</h1>
      <p>The site saves a copy of all its data (events, registrations, enquiries and content) once a day whenever something changes, and keeps the last 30 days. Download a copy now and then, and keep it somewhere safe.</p>
      <p><a className="btn" href="/admin/backup">Download current data</a></p>
      <div className="tbl"><table><thead><tr><th>Daily snapshot</th><th></th></tr></thead><tbody>
        {days.length ? days.map((d) => <tr key={d}><td className="n">{d}</td><td><a href={`/admin/backup?day=${d}`}>Download</a></td></tr>)
          : <tr><td colSpan={2}>No snapshots yet. The first is saved the next time anything changes.</td></tr>}
      </tbody></table></div>
      <p style={{ fontSize: 14, color: "var(--mute)" }}>To restore a snapshot, send the file to your developer.</p>
    </>
  );
}
