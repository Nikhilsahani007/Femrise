import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "@/lib/actions";
export const dynamic = "force-dynamic";
export default async function Panel({ children }) {
  await requireAdmin();
  return (
    <div className="admin">
      <aside>
        <img src="/logo.png" alt="FemRise Club" />
        <Link href="/admin">Overview</Link>
        <Link href="/admin/events">Events</Link>
        <Link href="/admin/registrations">Registrations</Link>
        <Link href="/admin/enquiries">Enquiries</Link>
        <Link href="/admin/sports">Sports</Link>
        <Link href="/admin/content">Website content</Link>
        <Link href="/admin/backups">Backups</Link>
        <a href="/" target="_blank">View site ↗</a>
        <form action={logout}><button>Sign out</button></form>
      </aside>
      <main>{children}</main>
    </div>
  );
}
