import { publicContact } from "@/lib/contact";
import Link from "next/link";
export default function Footer({ site }) {
  const { email, whatsapp } = publicContact(site);
  return (
    <footer className="site-foot band tight">
      <div className="wrap">
        <div className="footer-editorial"><span className="label">FemRise / Hyderabad</span><h2>Driven by Sport.<br/><em>United by Women.</em></h2><Link className="btn light" href="/community#join">Join the club ↗</Link></div><div className="grid">
          <div>
            <img className="logo" src="/logo-mark.png" alt="FemRise Club" />
            <p>A women's sports club in {site.city.split(",")[0]}.</p>
          </div>
          <div><h4>Explore</h4><ul><li><Link href="/sports">Sports</Link></li><li><Link href="/events">Events</Link></li><li><Link href="/programs">Programmes</Link></li><li><Link href="/gallery">Gallery</Link></li></ul></div>
          <div><h4>Club</h4><ul><li><Link href="/about">About us</Link></li><li><Link href="/community#join">Join FemRise</Link></li><li><Link href="/collaborate">Collaborate</Link></li><li><Link href="/community#faq">FAQ</Link></li></ul></div>
          <div><h4>Contact</h4><ul>
            <li><a href={`https://www.instagram.com/${site.instagram}`} target="_blank" rel="noopener">Instagram @{site.instagram}</a></li>
            {whatsapp && <li><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">WhatsApp {"+" + whatsapp}</a></li>}
            {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
            <li>{site.city}</li></ul></div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} FemRise Club. All rights reserved.</span><span><Link href="/policies">Privacy · Terms · Event policy</Link></span></div>
      </div>
    </footer>
  );
}
