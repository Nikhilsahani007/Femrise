"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const links = [["/sports", "Sports"], ["/events", "Events"], ["/programs", "Programs"], ["/gallery", "Gallery"], ["/about", "About"], ["/community", "Community"], ["/contact", "Contact"]];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="site-head">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="FemRise Club home"><img src="/logo-mark.png" alt="FemRise Club" /></Link>
        <nav aria-label="Main">
          <ul className={`nav ${open ? "open" : ""}`}>
            {links.map(([h, l]) => (
              <li key={h}><Link href={h} aria-current={path.startsWith(h) ? "page" : undefined}>{l}</Link></li>
            ))}
          </ul>
        </nav>
        <Link href="/community#join" className="btn cta">Join the club</Link>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
      </div>
    </header>
  );
}
