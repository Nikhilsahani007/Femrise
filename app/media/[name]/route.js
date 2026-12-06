// Serves images uploaded at runtime (local/VPS mode). `next start` only serves
// files that were in public/ at build time, so /uploads/* is rewritten here.
import { promises as fs } from "node:fs";
import path from "node:path";

const TYPES = { jpeg: "image/jpeg", jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif" };

export async function GET(_req, { params }) {
  const { name } = await params;
  const ext = name.split(".").pop().toLowerCase();
  if (!/^[\w-]+\.(jpe?g|png|webp|avif)$/i.test(name) || !TYPES[ext]) return new Response("Not found", { status: 404 });
  try {
    const buf = await fs.readFile(path.join(process.cwd(), "public", "uploads", name));
    return new Response(buf, { headers: { "Content-Type": TYPES[ext], "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
