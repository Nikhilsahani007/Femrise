import { readDb } from "@/lib/db";
import { saveSite } from "@/lib/actions";
export default async function Content({ searchParams }) {
  const { saved } = await searchParams;
  const { site, programs = [] } = await readDb();
  const Thumb = ({ src }) => (src ? <div className="thumbs"><img src={src} alt="Current" /></div> : <small style={{ color: "var(--mute)" }}>No photo yet, showing the placeholder.</small>);
  const F = ({ k, label, rows }) => <label>{label}{rows ? <textarea name={k} rows={rows} defaultValue={site[k]} /> : <input name={k} defaultValue={site[k]} />}</label>;
  const fs = [...site.founders, {}, {}, {}].slice(0, 3);
  return (
    <>
      <h1>Website content</h1>
      {saved && <div className="msg ok" style={{ marginBottom: 16, maxWidth: 820 }}>Saved. Changes are live on the website.</div>}
      <form action={saveSite} className="f panel" style={{ maxWidth: 820 }}>
        <h3>Homepage</h3>
        <F k="heroTitle" label="Hero headline" /><F k="heroText" label="Hero text" rows={2} />
        <label>Hero photo (16:9)<input type="file" name="heroImage" accept="image/*" /></label><Thumb src={site.campaignImage || "/sport/swimming.webp"} />
        <F k="intro" label="Short introduction" rows={3} />
        <h3 style={{ marginTop: 16 }}>About page</h3>
        <label>About page banner photo (21:9, wide)<input type="file" name="aboutImage" accept="image/*" /></label><Thumb src={site.aboutImage} />
        <F k="story" label="Why FemRise was started" rows={5} /><F k="mission" label="Mission" rows={2} /><F k="vision" label="Vision" rows={2} />
        {fs.map((f, i) => <div key={i} className="two"><label>Founder {i + 1} name<input name={`f${i}name`} defaultValue={f.name} /></label><label>Role<input name={`f${i}role`} defaultValue={f.role} /></label><label style={{ gridColumn: "1/-1" }}>Bio<textarea name={`f${i}bio`} rows={2} defaultValue={f.bio} /></label><label>Portrait (4:5)<input type="file" name={`f${i}photo`} accept="image/*" /></label><Thumb src={f.photo} /></div>)}
        <h3 style={{ marginTop: 16 }}>Programs page photos</h3>
        {programs.map((p, i) => <div key={i} className="two"><input type="hidden" name={`p${i}present`} value="1" /><label>Title<input name={`p${i}title`} defaultValue={p.title} required /></label><label>Status label<input name={`p${i}status`} defaultValue={p.status} placeholder="Coming soon" /></label><label style={{ gridColumn: "1/-1" }}>Description<textarea name={`p${i}text`} rows={2} defaultValue={p.text} /></label><label>Photo (4:3)<input type="file" name={`p${i}photo`} accept="image/*" /></label><Thumb src={p.image} /></div>)}
        <h3 style={{ marginTop: 16 }}>Social proof (homepage)</h3>
        <p style={{ margin: 0, fontSize: 14, color: "var(--mute)" }}>Shown on the homepage only when filled in. Use real members' words and photos, with their permission.</p>
        <F k="memberCount" label='Number of women who have played with us (e.g. 120 — leave empty to hide)' />
        {[0, 1, 2].map((i) => { const t = site.testimonials?.[i] || {}; return <div key={i} className="two"><label style={{ gridColumn: "1/-1" }}>Quote {i + 1}<textarea name={`t${i}quote`} rows={2} defaultValue={t.quote} /></label><label>First name<input name={`t${i}name`} defaultValue={t.name} /></label><label>Detail (e.g. "Ride & Rise, Dec 2026")<input name={`t${i}detail`} defaultValue={t.detail} /></label><label>Photo (square, optional)<input type="file" name={`t${i}photo`} accept="image/*" /></label><Thumb src={t.photo} /></div>; })}
        <h3 style={{ marginTop: 16 }}>Contact details</h3>
        <div className="two"><F k="email" label="Email" /><F k="phone" label="Phone (display)" /></div>
        <div className="two"><F k="whatsapp" label="WhatsApp number (digits with country code, e.g. 9190000…)" /><F k="instagram" label="Instagram handle" /></div>
        <F k="city" label="Location" />
        <div><button className="btn">Save content</button></div>
      </form>
    </>
  );
}
