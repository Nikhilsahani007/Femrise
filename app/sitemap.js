import { readDb } from "@/lib/db";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://femrise-club.vercel.app";
  const db = await readDb();
  const pages = ["", "/about", "/sports", "/events", "/programs", "/gallery", "/community", "/collaborate", "/contact", "/policies"];
  return [
    ...pages.map((p) => ({ url: base + p, changeFrequency: "weekly" })),
    ...db.sports.map((s) => ({ url: `${base}/sports/${s.slug}` })),
    ...db.events.filter((e) => e.published).map((e) => ({ url: `${base}/events/${e.slug}` })),
  ];
}
