import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import EventDetail from "@/components/EventDetail";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = (await readDb()).events.find((x) => x.slug === slug && x.published);
  return e ? { title: e.title, description: `${fmtDate(e.date)} at ${e.venue}. ${e.description.slice(0, 120)}` } : {};
}
export default async function EventPage({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const e = db.events.find((x) => x.slug === slug && x.published);
  if (!e) notFound();
  return <EventDetail db={db} e={e} />;
}
