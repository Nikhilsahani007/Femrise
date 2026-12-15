import { readDb } from "@/lib/db";
import { membershipSports } from "@/lib/membership";
import MembershipForm from "@/components/MembershipForm";
export const metadata = { title: "Join FemRise", description: "Why join FemRise, how membership works, community guidelines and FAQ." };
const benefits = [["First access", "Members hear about events before they go public and get priority seats."], ["Member pricing", "Discounts on sessions and programmes once membership launches."], ["Your WhatsApp crew", "Event groups plus a members' channel for meetups, carpools and match-ups."], ["Try everything", "A different sport every month, so you can find the one you love."]];
const guidelines = [
  ["Commit with purpose", "Make time to stay active, show up consistently and grow through sport."],
  ["Be respectful", "Treat every member with kindness and respect. Make everyone feel welcome."],
  ["Show up", "If you RSVP for a meetup, make every effort to attend. Let the organizers know in advance if you can’t make it."],
  ["Attendance policy", "If you miss three consecutive meetups without informing the organizers or providing a valid reason, you may be removed from the community."],
  ["Stay relevant", "Keep conversations focused on FemRise, sports and community updates."],
  ["No spam", "Ask an admin before sharing promotions, advertisements or unrelated forwards."],
  ["Respect privacy", "Get members’ consent before sharing their photos or personal information."],
  ["Safe space", "FemRise does not tolerate bullying, harassment or discrimination."]
];
const faqs = [["Do I need any experience?", "No. Every session is designed for beginners, with coaches teaching the basics first."], ["Can I come alone?", "Yes, most members do. Small groups and warm-ups make it easy to meet people."], ["What do I need to bring?", "Comfortable sportswear and water. Equipment is included unless the event says otherwise."], ["How do I pay?", "Check the event page for booking instructions. For WhatsApp bookings, the team will confirm availability and payment details."], ["What if I can't make it?", "Tell the organizers in advance. Check the event policy for cancellation details."], ["Is there an age limit?", "Most sessions are for women 16 and over. Some programmes have their own age range."]];
export default async function Community() {
  const { sports } = await readDb();
  return (
    <>
      <section className="band"><div className="wrap grid2" style={{ alignItems: "end" }}>
        <div><span className="label">Community</span><h1 style={{ marginTop: 14 }}>Welcome to <em className="accent">FemRise!</em> 🤍</h1></div>
        <div><p className="lede">A girls-only sports community in Hyderabad where women come together to play, connect and build genuine friendships through sports.</p><p>Whether you’re a beginner or a pro, this is your space to stay active, try new sports and be part of a supportive, inclusive community. Let’s show up, encourage one another and create unforgettable weekends together.</p><a className="btn" href="#join">Join the club</a> <a className="link" href="#guidelines">Read the guidelines</a></div>
      </div></section>
      <section className="band paper"><div className="wrap"><span className="label">The community</span><h2 style={{ marginBottom: 30 }}>Why join FemRise?</h2><div className="grid4 editorial-benefits">{benefits.map(([t, d],i) => <div key={t} className="reveal"><span className="label">0{i+1}</span><h3>{t}</h3><p style={{ marginTop: 10 }}>{d}</p></div>)}</div></div></section>
      <section className="band redband"><div className="wrap">
        <h2>How membership works</h2>
        <div className="steps" style={{ marginTop: 30 }}>
          <div><h3>Sign up free</h3><p>Fill in the form below. It takes a minute.</p></div>
          <div><h3>Join the channel</h3><p>Our team will contact you about joining the FemRise WhatsApp community if you opt in.</p></div>
          <div><h3>Book sessions</h3><p>Choose a meetup and follow the booking instructions on its event page.</p></div>
          <div><h3>Keep playing</h3><p>Come back regularly and support your teammates.</p></div>
        </div>
      </div></section>
      <section className="band community-join"><div className="wrap grid2">
        <div id="guidelines">
          <h2>FemRise community guidelines</h2>
          <p className="lede">We’re building a community of women who consistently show up for themselves, support one another and grow through sports.</p>
          <div className="num">{guidelines.map(([title, text]) => <div key={title}>
            <p style={{ margin: 0 }}><strong>{title}</strong><br />{text}</p>
          </div>)}</div>
          <a className="link" href="#join">Go to the membership form</a>
        </div>
        <div className="panel" id="join">
          <h2>Join the <em className="accent">club.</em></h2>
          <MembershipForm sports={membershipSports(sports)} />
        </div>
      </div></section>
      <section className="band paper" id="faq"><div className="wrap grid2">
        <h2>Questions</h2>
        <div>{faqs.map(([q, a]) => <details key={q} style={{ borderBottom: "1px solid var(--rule)", padding: "16px 0" }}><summary style={{ cursor: "pointer", fontFamily: "var(--serif)", fontSize: 22 }}>{q}</summary><p style={{ marginTop: 10 }}>{a}</p></details>)}</div>
      </div></section>
    </>
  );
}
