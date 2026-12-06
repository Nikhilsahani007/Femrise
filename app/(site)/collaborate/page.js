import EnquiryForm from "@/components/EnquiryForm";
export const metadata = { title: "Collaborate", description: "Partner with FemRise: influencers, sponsors, sports academies and schools." };
const ways = [["Creators & influencers", "Play a session with us and share the experience. Ideal for fitness, lifestyle and Hyderabad creators."], ["Brands & sponsors", "Sponsor an event series, kit our members, or launch a product to an engaged community of active women."], ["Sports academies & venues", "Host FemRise sessions and introduce your sport and coaches to new players."], ["Schools", "Bring our Taekwondo for Schools programme to your students."]];
export default function Collaborate() {
  return (
    <>
      <section className="band"><div className="wrap grid2" style={{ alignItems: "end" }}>
        <div><span className="label">Collaborate</span><h1 style={{ marginTop: 14 }}>Back women <em className="accent">in sport.</em></h1></div>
        <p className="lede">We work with creators, brands, academies and schools who want more women playing sport in Hyderabad.</p>
      </div></section>
      <section className="band paper"><div className="wrap grid4 editorial-benefits">{ways.map(([t, d]) => <div key={t} className="reveal"><h3>{t}</h3><p style={{ marginTop: 10 }}>{d}</p></div>)}</div></section>
      <section className="band"><div className="wrap grid2">
        <div><h2>Start a conversation</h2><p className="lede">Tell us who you are and what you have in mind. We reply to every enquiry within two working days.</p></div>
        <div className="panel"><EnquiryForm types={["Collaboration", "Sponsorship", "Academy partnership", "School programme"]} defaultType="Collaboration" showHandle /></div>
      </div></section>
    </>
  );
}
