import { publicContact } from "@/lib/contact";
// Cached for 5 minutes and refreshed whenever the admin saves; event status follows the clock.
export const revalidate = 300;
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { Suspense } from "react";
import { readDb, isOpen } from "@/lib/db";
import { fmtDate } from "@/lib/format";
export default async function SiteLayout({ children }) {
  const { site, events } = await readDb();
  const { email, whatsapp } = publicContact(site);
  const next = events.filter((e) => e.published && isOpen(e)).sort((a, b) => a.date.localeCompare(b.date))[0];
  const notice = next && { href: `/events/${next.slug}`, text: `Next up: ${next.title} · ${fmtDate(next.date, { weekday: "short", day: "numeric", month: "short" })} · Registrations open` };
  const ld = { "@context": "https://schema.org", "@type": "SportsOrganization", name: "FemRise Club", slogan: "Driven by Sport. United by Women.", email: email || undefined, telephone: whatsapp ? "+" + whatsapp : undefined, address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" }, sameAs: [`https://www.instagram.com/${site.instagram}`] };
  return (
    <>
      <a href="#main" className="hp">Skip to content</a>
      <Header notice={notice} />
      <main id="main">{children}</main>
      <Footer site={site} />
      {whatsapp && <a className="wa" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hi FemRise! I'd like to know more about your events.")}`} target="_blank" rel="noopener" aria-label="Chat with FemRise on WhatsApp">
        <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.6 14.2c-.2.7-1.4 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1a16 16 0 0 1-6.6-5.8c-.5-.8-1-1.9-1-3s.6-1.7.8-2c.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z"/></svg>
      </a>}
      <Suspense fallback={null}><Reveal /></Suspense>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
