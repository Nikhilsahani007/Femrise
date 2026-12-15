# FemRise Club: website MVP

Official website for **FemRise Club**, a women's sports club in Hyderabad.
*Driven by Sport. United by Women.*

Built by NS SiteCraft Solutions with Next.js 15 (App Router) and React 19. There is no database server: content lives in a JSON file for the demo.

## Quick start

```bash
npm install
cp .env.example .env.local      # set ADMIN_PASSWORD at minimum
npm run dev                     # http://localhost:3000
```

- Admin dashboard: `/admin` (default password `femrise-admin` if `ADMIN_PASSWORD` is not set)
- Reset demo data: `npm run reset-data`

## What's included

| Area | Features |
|---|---|
| **Public site** | Home (hero, next-event chip, sports, upcoming events, what makes us different, beginners block, community photos, how it works, influencer/brand collaboration, join CTA), About (story, mission, vision, founders), Sports + one page per sport, Events (upcoming/past tabs, sport filter), Event detail (date, venue, timings, price, inclusions, seats left, registration, recap, photo gallery), Programs, Gallery (filter by event), Community/Join (benefits, membership, guidelines, FAQ, join form), Collaborate, Contact, Policies |
| **Registration** | Online form with validation and a honeypot; capacity checks and duplicate protection; Razorpay checkout with server-side signature verification; auto confirmation email; an optional external registration link per event |
| **Admin dashboard** | Overview stats; add, edit and delete events (dates, times, venue, price, capacity, inclusions, publish toggle); cover and gallery photo uploads; sports CRUD; registrations list with status changes and CSV export; enquiries inbox; editing of website copy, founders and contact details |
| **Integrations** | Floating WhatsApp button and wa.me links, Instagram links, Google Analytics 4 (`NEXT_PUBLIC_GA_ID`), Resend email |
| **SEO** | Per-page metadata, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (`SportsOrganization`, `SportsEvent`) |
| **Security** | HMAC-signed httpOnly admin session, constant-time password check, admin-only server actions, upload type and size limits, security headers |

## Demo mode vs live

| Feature | Without keys (demo) | With keys |
|---|---|---|
| Payments | Paid registration requires gateway configuration. Free events can confirm immediately | `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` opens Razorpay Checkout (UPI, cards, net banking) |
| Email | Submissions are saved without sending mail | `RESEND_API_KEY` sends real emails |
| Analytics | Off | `NEXT_PUBLIC_GA_ID` |

## Project structure

```
app/
  (site)/            public pages (shared header, footer, WhatsApp button)
  admin/login        admin sign-in
  admin/(panel)/     protected dashboard pages
  sitemap.js robots.js icon.png
components/          Header, Footer, Photo, EventCard, EnquiryForm, Reveal
lib/
  actions.js         all server actions (registration, enquiries, admin CRUD)
  db.js              JSON file store (data/db.json, created from seed.json)
  auth.js email.js payments.js format.js
data/seed.json       starting content (sample events and placeholder founders)
public/              logo, uploads/
research/            reference-site research, design direction, brand assets
```

## Before launch

1. **Real logo files.** Replace `public/logo.png` and `public/logo-mark.png` with SVG/PNG exports from Canva.
2. **Photography.** Upload real photos via the admin dashboard. Red duotone figures show until then.
3. **Content.** Founders' bios, the real event list and the policy wording (the current text is a template) need client approval.
4. **Hosting.** The JSON store and local uploads need a persistent disk: a VPS, Railway or Render. For Vercel, swap `lib/db.js` for Postgres (Supabase/Neon) and uploads for Cloudinary or S3. Both are isolated to `lib/db.js` and `saveUpload()` in `lib/actions.js`.
5. **Accounts.** Set `ADMIN_PASSWORD`, `ADMIN_SECRET`, Razorpay keys, Resend with a verified domain, the GA4 ID and `NEXT_PUBLIC_SITE_URL`.
6. **Contact details.** WhatsApp number, phone and email in **Admin → Website content** (seeded with placeholders).

Sample events, prices and venues in `data/seed.json` are for demo only.

### Website email

Set `RESEND_API_KEY` and `EMAIL_FROM` in the hosting environment, then redeploy. Use a sender address on a domain verified in Resend. Membership applications and confirmed event bookings send a receipt to the participant. Replies go to thefemriseclub@gmail.com. Website enquiries notify that inbox, or the address set in `ADMIN_EMAIL`, and organizers can reply directly to the enquirer. Verify delivery with a test signup after deployment.

The homepage campaign photo is editable in Admin → Website content. Stock photography is sourced from Pexels: [swimming](https://www.pexels.com/photo/18673054/), [horse riding](https://www.pexels.com/photo/7883415/), [badminton](https://www.pexels.com/photo/8007076/), [pickleball](https://www.pexels.com/photo/29665443/), [martial arts](https://www.pexels.com/photo/6280068/), [cricket](https://www.pexels.com/photo/20652481/) and [target](https://www.pexels.com/photo/6655494/).
