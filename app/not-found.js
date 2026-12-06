import Link from "next/link";
import "./globals.css";
export const metadata = { title: "Page not found", robots: { index: false } };
export default function NotFound() {
  return <section className="band" style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center" }}><div><img src="/logo.png" alt="FemRise Club" style={{ height: 120, width: "auto", margin: "0 auto 24px" }} /><h1>Out of bounds.</h1><p className="lede" style={{ margin: "16px auto 24px" }}>That page doesn't exist.</p><Link className="btn" href="/">Back to home</Link></div></section>;
}
