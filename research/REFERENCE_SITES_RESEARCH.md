# FemRise — Reference Site Research

Client: **FemRise** (women's sports club, Hyderabad) · Agency: NS SiteCraft Solutions
Captured: 30 Nov 2026 · Sources: https://girlhood-blue.vercel.app/ , https://www.tracksmith.com/

---

## 0. Brief summary (from client PDF)

- **Tagline:** "Driven by Sport. United by Women." · Sub-label: "A WOMEN'S SPORTS CLUB"
- **Colours:** dark red **`#7D1111`** (✅ confirmed by sampling the logo; the brief's `#7d111` was a typo), black `#000000`, light yellow/cream `#FFFDF4`
- **Pages:** Home, About, Sports & Activities (Swimming, Horse riding, Badminton, Shooting, Pickleball, Cricket, Martial arts, + future), Events (upcoming, details, date/venue/time, pricing & inclusions, register, past + gallery), Community/Join Us, Programs (Past: Swimming; Future: Taekwondo for schools)
- **Homepage:** premium hero, intro, Explore Sports, Upcoming Events, What Makes Us Different, community photos, Join CTA, **influencer collaboration section**, footer with socials/contact
- **Functionality:** event CRUD, online registration + form, payment gateway, auto-email, gallery, contact/enquiry, WhatsApp, Instagram, admin dashboard, responsive, SEO, GA
- **Tone:** premium sports/lifestyle brand. **Not** pink, childish or overly feminine. Editorial, Pinterest-style photography.

---

## 0b. Logo & brand assets (received 30 Nov)

Files: `research/brand/logo-full-on-white.jpg`, `research/brand/logo-mark-on-cream.jpg` (phone screenshots from Canva; **we need SVG/PNG exports**)

- **Name in logo:** "FEMRISE **Club**". The brand reads as *FemRise Club*.
- **Wordmark:** "FEMRISE" in a tall, condensed, high-contrast **Didone serif** (thin hairlines, heavy stems), all caps.
- **Script overlay:** "Club" in a flowing calligraphic script with a long swash loop wrapping around the wordmark.
- **Icon:** a silhouette of a running woman with flowing hair, sitting inside the "C" of Club.
- **Lockup line:** "DRIVEN BY SPORT. UNITED BY WOMEN. / A WOMEN'S SPORTS CLUB" in a condensed serif, all caps.
- **Single colour:** `#7D1111` on white or on cream `#FFFDF4`.
- **Instagram:** [@femrise.club](https://www.instagram.com/femrise.club)

**This changes the typography direction.** The logo is *elegant editorial serif*, not athletic grotesk. Headings should echo it:
- Display: a condensed Didone. Free options are **Instrument Serif** (closest free match for the condensed caps), **Bodoni Moda** or **Playfair Display**; paid options are Saol Display / Editorial New.
- Script accents: use the logo's "Club" artwork itself, or sparingly *Pinyon Script*. Never use script for body text.
- Body/UI: a neutral clean sans (**Inter** / **Manrope**) at wide tracking for small caps labels.
- Net feel: a **"Vogue × sports club"** heritage look. Tracksmith's restraint and layout, but with fashion-editorial serif type in brand red.

---

## 1. Girlhood (girlhood-blue.vercel.app): direct local peer

**What it is:** "girlhood — Hyderabad's girls-only community". Same city and audience, and it overlaps with FemRise on sports events (horse riding, go-karting, a "SPORTS" event at MAG Sports Arena). It is the closest functional reference and also **effectively a competitor**.

### Tech
- Vite + React SPA (single bundle `/assets/index-*.js`), hosted on Vercel
- Fonts: **Playfair Display** (headings, italics for accent words), **DM Sans** (body), **Caveat** (handwritten notes/stickers)
- Palette (from computed CSS): plum `#3D1D35` (text), mauve `#8B5378`, `#A9799B`, blush `#F8DCD9`/`#FCEFED`, peach `#EDAFAC`, butter `#FBE3A6`, cream bg `#FFFDFB`

### Sitemap / nav
Header: Logo · Events · Gallery · About · Contact · **[Join an event]** button
Footer: tagline + Quick links (Home, Our Story, Experiences, Upcoming Events, Gallery, FAQs, Contact) · Connect (Instagram @girlhood.hyd, email) · Privacy / Terms / **Event Policies**

### Homepage sections (in order)
1. **Hero:** eyebrow "A LITTLE MORE LIFE, A LITTLE MORE GIRLHOOD 🎀"; H1 "Your people. Your plans. *Your Girlhood.*"; intro + italic line; CTAs "Explore Experiences" / "Our Story"; **"Next up" mini event card** (date chip + name); arch/circle-framed image collage with sticker labels ("come solo, leave with a squad", "girls only").
2. **Diagonal double marquee strip:** "2 curated events every month ✿ Sundays are for the girls ✿ Girls only. Always. ✿ Small groups, real conversations ✿ Made with love in Hyderabad"
3. **Story teaser:** "It started with a simple thought." with arch image, "est. 2026 · Hyderabad" sticker, "Read our story"
4. **What makes Girlhood different?:** 5 numbered cards (01–05): Real Connections · New Experiences · Fun That Feels Affordable · A Space to Feel Comfortable · A Community That Grows With You
5. **Upcoming events:** card with date badge, category tag, title, date/time, venue, **price (₹599)**, Register. Example: *Her Ground* (SPORTS), Sun 6 Dec, 3–5 PM, MAG Sports Arena, Attapur
6. **Past events:** cards with "Recap" / "See photos": Daycation (farmhouse), **Hooves & Her 🐎 (horse riding, Stallion Horse Riding Academy)**, Girls On Track (go-karting, Flip Side)
7. **Experience categories:** Picnics, Adventures, Cafés & City, Games, Trips (letter + emoji cards)
8. **"Coming alone? Perfect."**: large solo-friendly reassurance block + "Find your first event"
9. **How it works:** 4 steps: Pick an event → Grab your spot (register on site, limited seats) → Get the details (**added to event WhatsApp group**) → Show up & say hi
10. **Gallery teaser:** "A glimpse into our world." + Instagram link + full gallery
11. **"There's no girlhood type."**: tag cloud of personas (New to Hyderabad, HITEC City techie, Biryani loyalist, Irani chai > coffee, Plant mom…)
12. **FAQ teaser:** 5 Qs + "See all 10 questions"
13. **Contact block:** Instagram DM, email, location
14. Footer

### Inner pages
- **/events:** "What's happening." Upcoming / Past tabs, same cards
- **/about:** long-form origin story, **Community Guidelines (7 numbered rules**, e.g. girls only, kindness, privacy, ask before sharing photos, respect venues, follow safety rules, no refunds), full 10-item FAQ accordion, CTA "Ready to meet your people?"
- **/gallery:** filter chips per event (All / Hooves & Her / First Bloom / Girls On Track) with a masonry grid
- **/contact:** form (Name*, Email, Phone, Message*) plus Instagram, email, location
- **/policies/privacy, /terms, /events**

### Take / avoid
- ✅ Take: the information architecture, the "next up" hero chip, event card anatomy (date badge, tag, venue, price, register), Upcoming/Past tabs, recap and photos per past event, how-it-works steps, WhatsApp-group onboarding, community guidelines, FAQ, per-event gallery filters, event policies page, the solo-friendly messaging
- ❌ Avoid: the pink/plum pastel palette, emojis, handwritten font, stickers and blob shapes. That is exactly the "overly pink/feminine" look the brief rules out. FemRise has to look visibly different from this peer.

---

## 2. Tracksmith (tracksmith.com): premium brand benchmark

**What it is:** an independent Boston running brand that combines e-commerce with community (Hare A.C. membership, Trackhouse store, Journal, Foundation). It is the reference for **premium feel and brand voice**.

> Capture note: page text and structure were captured. The CSS/images host (`assets.tracksmith.com`) was blocked in this environment, so screenshots rendered unstyled. The visual notes below come from the markup plus known brand conventions; check them on the live site in a browser.

### Tech
Astro front-end plus Shopify (checkout.tracksmith.com), GTM/GA4, Sentry, accessiBe accessibility widget, consent banner.

### Design language
- Typography: **Akzidenz-Grotesk Extended** (wide, uppercase grotesk) for headings/nav, paired with a classic serif. The look is athletic heritage, collegiate and restrained.
- Palette: black/white plus off-white greys (`#EFEFEF`, `#E7E9EB`), navy `#0A1E32`, and a muted **gold/khaki accent `#857151`**. Colour is used sparingly.
- Large full-bleed editorial photography and film, generous whitespace, little ornament, and short uppercase CTAs ("SHOP MEN", "RUN WITH US").

### Structure
- Utility bars: promo countdown, announcement carousel
- Nav: New · Women · Men · **Community** · Gifting · Menu
- Home: hero campaign banners → product rail → feature story ("Midnight Ryder") → "Start Here" (onboarding for newcomers) → **The Journal** ("Stories and films exploring life on and off the track") → **"For the Love"** community block ("Running is better in community. Run with us locally or connect with more athletes via Hare A.C." with CTAs Run With Us / Join Hare A.C.) → **The Tracksmith Foundation** (youth access to track & field: Donate / Learn More) → trust strip (free shipping, 100-mile guarantee) → email signup → footer
- Footer columns: Tracksmith (About, How We Work, Retail Store, Foundation, Careers, address) · Service (FAQs, Returns, Newsletters, Gift Cards, Contact, phone) · Legal · Region · Follow us

### About page voice (worth emulating)
Headlines are short manifesto lines: "Champion for the Running Class", "It's All In The Name" (meaning of the name), "The Hare" (meaning of the logo), "New England Born & Bred" (rooted in place), "Race Day Is Sacred" (belief), "Come Run with Us" (invitation). The voice is confident, values-led and story-driven, never cutesy.

### Take
- ✅ Editorial, magazine-like layout; full-bleed imagery; restrained palette with one accent colour; wide grotesk caps for headings
- ✅ An "about" page built as a manifesto: meaning of the name and logo, "Hyderabad Born & Bred", beliefs
- ✅ A **Journal / Stories** section (athlete features, event recaps) for SEO and long-term brand growth
- ✅ "Start Here" newcomer path, which maps to **"New to sport? Start here"** for beginners
- ✅ A Foundation block, which maps to **Programs** (Taekwondo for schools, Swimming program)
- ✅ Membership-club framing (Hare A.C.), which maps to **FemRise Club membership**
- ✅ Newsletter signup and a trust strip

---

## 3. Recommended direction for FemRise

**"Tracksmith's look, Girlhood's functionality."** That means a premium, editorial sports-club aesthetic on top of a proven local event-community flow.

### Visual system (proposal)
- Colours: cream `#FFFDF4` base · black `#000000` type · **`#7D1111`** as the single accent for CTAs, date badges and highlights. No pinks, no gradients.
- Type: condensed Didone serif headings matching the logo (see §0b) + clean sans body (Inter/Manrope) + small spaced-caps labels.
- Imagery: full-bleed, high-contrast, editorial photos of women mid-action; a consistent warm grade; duotone red/black for section breaks.
- Motion: a subtle marquee strip of sports names ("SWIMMING • HORSE RIDING • BADMINTON • SHOOTING • PICKLEBALL • CRICKET • MARTIAL ARTS"), image reveal on scroll, smooth scroll. Nothing bouncy.

### Sitemap
Home · About · Sports · Events (Upcoming / Past + Gallery) · Programs · Join the Club · Contact, plus Journal (phase 2), Partner/Collaborate, FAQ, Policies (Privacy, Terms, Event & Refund Policy)

### Homepage order
1. Full-bleed hero: "Driven by Sport. United by Women." + "Next event" chip + Join / Explore Events
2. Sports marquee strip
3. Short intro / manifesto
4. Explore Sports grid (7 tiles + "More coming")
5. Upcoming events (cards: date badge · sport tag · venue · time · ₹price · inclusions · Register)
6. What Makes Us Different (4–5 points: beginner-friendly, women-only coaching/spaces, all-inclusive pricing, community beyond the court, pro venues and academies)
7. "Never played before? Perfect.", the beginner reassurance block (inspired by Girlhood's "Coming alone?")
8. How it works (Pick a sport → Register & pay → Join the WhatsApp group → Show up and play)
9. Community photos / highlights (Instagram-linked)
10. Programs teaser (Swimming → Taekwondo for schools)
11. Collaborate: influencers, sponsors, academies (form)
12. Join FemRise CTA + newsletter
13. Footer: socials, WhatsApp, email, location, policies

### Functional stack suggestion
- Next.js (App Router) + Tailwind, deployed on Vercel
- Headless CMS for the admin dashboard (Sanity or Payload) covering events, sports, programs, gallery and site copy
- Razorpay for payments (India); Resend or similar for auto-confirmation emails; Cloudinary for media
- WhatsApp click-to-chat; Instagram feed embed; GA4; schema.org `Event` markup for SEO

### Open questions for the client
1. ~~Exact hex~~ ✅ `#7D1111` · ~~Instagram~~ ✅ @femrise.club
2. Logo as **SVG + transparent PNG** (current files are phone screenshots), plus the font names used in Canva
3. Photography: does the client have its own shoot, or should we use stock for launch?
4. Membership model: free community or paid tiers?
5. Refund/cancellation policy
6. Founders' bios and photos; past event data (Swimming program)
7. Domain and hosting preferences; Instagram/WhatsApp handles
