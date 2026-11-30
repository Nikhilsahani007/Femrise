import { readDb } from "@/lib/db";
import { markEnquiryRead } from "@/lib/actions";
export default async function Enquiries() {
  const { enquiries } = await readDb();
  return (
    <>
      <h1>Enquiries</h1>
      <div className="tbl"><table><thead><tr><th>Received</th><th>Type</th><th>From</th><th>Message</th><th></th></tr></thead><tbody>
        {enquiries.map((e) => <tr key={e.id} style={{ fontWeight: e.read ? 400 : 600 }}>
          <td className="n">{new Date(e.createdAt).toLocaleDateString("en-IN")}</td><td>{e.type}</td>
          <td>{e.name}<br /><a href={`mailto:${e.email}`}>{e.email}</a>{e.phone && <><br />{e.phone}</>}{e.handle && <><br />{e.handle}</>}</td>
          <td style={{ whiteSpace: "pre-wrap" }}>{e.message}</td>
          <td><form action={markEnquiryRead}><input type="hidden" name="id" value={e.id} /><button className="linkbtn">{e.read ? "Mark unread" : "Mark read"}</button></form></td>
        </tr>)}
        {!enquiries.length && <tr><td colSpan={5}>No enquiries yet.</td></tr>}
      </tbody></table></div>
    </>
  );
}
