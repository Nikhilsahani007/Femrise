import EnquiryForm from "@/components/EnquiryForm";
import { readDb } from "@/lib/db";
export const metadata = { title: "Contact", description: "Contact FemRise Club in Hyderabad by WhatsApp, Instagram, email or the enquiry form." };
export const dynamic = "force-dynamic";
export default async function Contact() {
  const { site } = await readDb();
  return (
    <section className="band contact-editorial"><div className="wrap grid2">
      <div>
        <span className="label">Contact</span><h1 style={{ marginTop: 14, marginBottom: 20 }}>Say <em className="accent">hello.</em></h1>
        <p className="lede">Questions about an event, a sport or working with us? We're a message away.</p>
        <div className="num" style={{ marginTop: 30 }}>
          <div><p style={{ margin: 0 }}><b>WhatsApp</b><br /><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">{site.phone}</a></p></div>
          <div><p style={{ margin: 0 }}><b>Instagram</b><br /><a href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener">@{site.instagram}</a></p></div>
          <div><p style={{ margin: 0 }}><b>Email</b><br /><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
          <div><p style={{ margin: 0 }}><b>Based in</b><br />{site.city}</p></div>
        </div>
      </div>
      <div className="panel"><span className="label">Write to us</span><h2>Start a conversation.</h2><EnquiryForm /></div>
    </div></section>
  );
}
