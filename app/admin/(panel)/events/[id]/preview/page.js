import Link from "next/link";
import { notFound } from "next/navigation";
import EventDetail from "@/components/EventDetail";
import { requireAdmin } from "@/lib/auth";
import { readDb } from "@/lib/db";

export default async function EventPreview({ params }) {
  await requireAdmin();
  const { id } = await params;
  const db = await readDb();
  const event = db.events.find(e => e.id === id);
  if (!event) notFound();
  return <><p>Organizer preview · <Link href={`/admin/events/${id}`}>Back to editor</Link></p><EventDetail db={db} e={event} preview /></>;
}
