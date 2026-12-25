"use client";
export default function GlobalError({ reset }) {
  return (
    <html lang="en-IN"><body style={{ fontFamily: "Georgia, serif", background: "#FFFDF4", color: "#000", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, textAlign: "center", padding: 24 }}>
      <div><h1 style={{ color: "#7D1111", fontWeight: 400 }}>FemRise is taking a breather.</h1><p>Please refresh in a moment.</p><button onClick={() => reset()} style={{ padding: "12px 20px", background: "#7D1111", color: "#FFFDF4", border: 0, cursor: "pointer" }}>Try again</button></div>
    </body></html>
  );
}
