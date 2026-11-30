export const metadata = { title: "Policies", description: "FemRise privacy policy, terms and event policy." };
export default function Policies() {
  return (
    <section className="band"><div className="wrap" style={{ maxWidth: 760 }}>
      <span className="label">Policies</span><h1 style={{ marginTop: 14, marginBottom: 30 }}>Privacy, terms and event policy</h1>
      <p className="msg err">Template text for the demo. FemRise must review and approve the final wording.</p>
      <h2 id="event" style={{ marginTop: 30 }}>Event policy</h2>
      <p>A spot is confirmed once payment is received. Cancellations made at least 48 hours before an event may be moved to a future session; later cancellations are non-refundable. If FemRise cancels an event, you receive a full refund. Participants take part at their own risk and must follow coach and venue safety instructions.</p>
      <h2 id="privacy" style={{ marginTop: 30 }}>Privacy</h2>
      <p>We collect your name, email, phone and the details you give when registering, only to run events and keep you informed. Payments are processed by Razorpay; we never see your card details. We don't sell your data. Email us to see or delete your data.</p>
      <h2 id="terms" style={{ marginTop: 30 }}>Terms</h2>
      <p>By using this site and registering for events you agree to our community guidelines. Photos may be taken at events for FemRise channels; tell the host if you'd prefer not to be photographed.</p>
    </div></section>
  );
}
