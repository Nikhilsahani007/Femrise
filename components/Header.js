"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

const left = [["/sports", "Sports"], ["/events", "Events"], ["/programs", "Programmes"], ["/gallery", "Gallery"]];
const right = [["/about", "About"], ["/community", "Community"], ["/contact", "Contact"]];

export default function Header({ notice }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const navRef = useRef(null);
  // Open menu fills the rest of the screen and the page behind it doesn't scroll.
  useEffect(() => {
    const nav = navRef.current;
    if (!open || !nav) return;
    const fit = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setOpen(false);
        return;
      }
      nav.style.maxHeight = `${Math.max(0, window.innerHeight - nav.getBoundingClientRect().top)}px`;
    };
    fit();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("resize", fit);
    return () => { document.body.style.overflow = prev; nav.style.maxHeight = ""; window.removeEventListener("resize", fit); };
  }, [open]);
  useEffect(() => { if (!open) return; const close = e => { if (e.key === "Escape") setOpen(false); }; window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, [open]);
  // Right-hand links also appear in the mobile menu (hidden on desktop via .m-only).
  const item = ([h, l], cls) => <li key={h} className={cls}><Link href={h} onClick={() => setOpen(false)} aria-current={path.startsWith(h) ? "page" : undefined}>{l}</Link></li>;
  return (
    <>
      {notice && <Link href={notice.href} className="notice">{notice.text} <span aria-hidden="true">→</span></Link>}
      <header className="site-head">
        <div className="wrap">
          <button className="menu-btn" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}><span /></button>
          <nav aria-label="Main" className="nav-l"><ul id="primary-nav" ref={navRef} className={`nav ${open ? "open" : ""}`}>{left.map((l) => item(l))}{right.map((r) => item(r, "m-only"))}<li className="m-only"><Link href="/community#join" onClick={()=>setOpen(false)}>Join the club</Link></li></ul></nav>
          <Link href="/" className="logo" aria-label="FemRise Club home"><img src="/logo-mark.png" alt="FemRise Club" /></Link>
          <div className="nav-r"><ul className="nav">{right.map((r) => item(r))}</ul><Link href="/community#join" className="btn cta">Join the club</Link></div>
        </div>
      </header>
    </>
  );
}
