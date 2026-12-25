// Integration smoke test: every public page, the SEO files and the 404 behave as expected.
// Usage: BASE_URL=https://femrise-club.vercel.app npm run test:smoke   (defaults to http://localhost:3000)
const base = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const pages = ["/", "/about", "/sports", "/events", "/events?show=past", "/programs", "/gallery", "/community", "/collaborate", "/contact", "/policies", "/robots.txt", "/sitemap.xml", "/favicon.ico"];
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? "PASS" : "FAIL"}  ${msg}`); if (!ok) failed++; };
const get = (p) => fetch(base + p, { redirect: "manual", signal: AbortSignal.timeout(15000) });

for (const p of pages) { const r = await get(p); check(r.status === 200, `${p} → ${r.status}`); }
// Every event and sport page listed in the sitemap must load.
const xml = await (await get("/sitemap.xml")).text();
for (const loc of [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => /^\/(events|sports)\/./.test(p))) {
  const r = await get(loc); check(r.status === 200, `${loc} → ${r.status}`);
}
const nf = await get("/this-page-does-not-exist"); check(nf.status === 404, `unknown page → ${nf.status} (expect 404)`);
const home = await (await get("/")).text();
check(!home.includes("localhost:3000") || base.includes("localhost"), "homepage has no localhost links");
check(/<link rel="canonical"/.test(home), "homepage has a canonical tag");
const admin = await get("/admin"); check([302, 303, 307, 308].includes(admin.status), `/admin redirects to login when signed out → ${admin.status}`);
const backup = await get("/admin/backup"); check(backup.status === 401, `/admin/backup refuses signed-out visitors → ${backup.status}`);
console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
