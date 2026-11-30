import Link from "next/link";
import { readDb } from "@/lib/db";
export default async function AdminSports() {
  const { sports } = await readDb();
  return (
    <>
      <div className="head"><h1 style={{ margin: 0 }}>Sports</h1><Link className="btn" href="/admin/sports/new">+ Add sport</Link></div>
      <div className="tbl"><table><thead><tr><th>Sport</th><th>Description</th><th>Status</th><th></th></tr></thead><tbody>
        {sports.map((s) => <tr key={s.slug}><td><b>{s.name}</b></td><td>{s.blurb}</td><td><span className={`st ${s.active ? "published" : "draft"}`}>{s.active ? "Active" : "Coming soon"}</span></td><td><Link href={`/admin/sports/${s.slug}`}>Edit</Link></td></tr>)}
      </tbody></table></div>
    </>
  );
}
