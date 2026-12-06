import Link from "next/link";
import MembershipForm from "@/components/MembershipForm";
export const metadata = { title: "Join FemRise", description: "Why join FemRise, how membership works, community guidelines and FAQ." };
const benefits = [["First access", "Members hear about events before they go public and get priority seats."], ["Member pricing", "Discounts on sessions and programmes once membership launches."], ["Your WhatsApp crew", "Event groups plus a members' channel for meetups, carpools and match-ups."], ["Try everything", "A different sport every month, so you can find the one you love."]];
const guidelines = ["Women only, always. FemRise is a safe space for women.", "Kindness first. No judgement, body-shaming or disrespect.", "Everyone was a beginner. Encourage, don't critique.", "Ask before you post. Get consent before sharing photos or videos of others.", "Respect coaches, venues and staff, and follow safety instructions.", "Be on time. Sessions start with warm-up for a reason.", "Registrations are confirmed once paid. See our event policy for cancellations."];
const faqs = [["Do I need any experience?", "No. Every session is designed for beginners, with coaches teaching the basics first."], ["Can I come alone?", "Yes, most members do. Small groups and warm-ups make it easy to meet people."], ["What do I need to bring?", "Comfortable sportswear and water. Equipment is included unless the event says otherwise."], ["How do I pay?", "Online when you register, by UPI, card or net banking."], ["What if I can't make it?", "Tell us at least 48 hours before and we'll try to move you to another session. See the event policy."], ["Is there an age limit?", "Most sessions are for women 16 and over. Some programmes have their own age range."]];
export default function Community() {
  return (
    <>
      <section className="band"><div className="wrap grid2" style={{ alignItems: "end" }}>
        <div><span className="label">Community</span><h1 style={{ marginTop: 14 }}>Find your <em className="accent">people.</em></h1></div>
        <div><p className="lede">FemRise is a community first. Join to hear about events, meet women who want to play, and help shape what we do next.</p><a className="btn" href="#join">Join the club</a></div>
      </div></section>
      <section className="band paper"><div className="wrap"><span className="label">The community</span><h2 style={{ marginBottom: 30 }}>Why join FemRise?</h2><div className="grid4 editorial-benefits">{benefits.map(([t, d],i) => <div key={t} className="reveal"><span className="label">0{i+1}</span><h3>{t}</h3><p style={{ marginTop: 10 }}>{d}</p></div>)}</div></div></section>
      <section className="band redband"><div className="wrap">
        <h2>How membership works</h2>
        <div className="steps" style={{ marginTop: 30 }}>
          <div><h3>Sign up free</h3><p>Fill in the form below. It takes a minute.</p></div>
          <div><h3>Join the channel</h3><p>Our team will contact you about joining the FemRise WhatsApp community if you opt in.</p></div>
          <div><h3>Book sessions</h3><p>Register for any event online, with priority seats.</p></div>
          <div><h3>Keep playing</h3><p>Paid membership with perks is coming in 2027.</p></div>
        </div>
      </div></section>
      <section className="band" id="guidelines"><div className="wrap grid2">
        <div><h2>Community guidelines</h2><p className="lede">A few promises that keep FemRise safe, warm and fun.</p></div>
        <div className="num">{guidelines.map((g) => <div key={g}><p style={{ margin: 0 }}>{g}</p></div>)}</div>
      </div></section>
      <section className="band paper" id="faq"><div className="wrap grid2">
        <h2>Questions</h2>
        <div>{faqs.map(([q, a]) => <details key={q} style={{ borderBottom: "1px solid var(--rule)", padding: "16px 0" }}><summary style={{ cursor: "pointer", fontFamily: "var(--serif)", fontSize: 22 }}>{q}</summary><p style={{ marginTop: 10 }}>{a}</p></details>)}</div>
      </div></section>
      <section className="band paper community-join" id="join"><div className="wrap grid2">
        <div><span className="label">Your first step</span><h2>Join the <em className="accent">Club.</em></h2><p className="lede">New to sport or coming on your own? You’re welcome here. Share your details to join the FemRise community and hear about upcoming experiences.</p><p>Prefer to see an event first? <Link href="/events">Browse upcoming events</Link>.</p></div>
        <div className="panel"><MembershipForm /></div>
      </div></section>
    </>
  );
}
