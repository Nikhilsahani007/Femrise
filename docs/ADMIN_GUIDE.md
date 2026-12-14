# FemRise website: admin guide

Everything below is done at **/admin** on the website. Sign in with the admin password (ask NS SiteCraft if you don't have it). Changes appear on the site straight away.

## Add an event
1. **Admin → Events → New event.**
2. Fill in the title, sport, date, **start and end time**, venue, Google Maps link, price and number of seats.
3. Write the description. The first paragraph is the short intro shown on cards; later paragraphs appear under "Good to know".
4. List what's included, one per line, as `Title – explanation`.
5. Upload a **cover image** (portrait, 4:5).
6. Tick **Published** and save.

The site handles the rest by itself:
- The top bar and the homepage "Next up" card show the next event that is open for registration.
- **Registration closes automatically when the event starts.** During the event the page says "Happening now".
- **After the end time the event moves to Past events.**
- Seats left update with every registration. When it's full, the page shows "This event is full".

Keep **2–3 upcoming events** listed whenever you can. With none, the homepage invites visitors to join the community and ask on WhatsApp.

## After an event
1. **Admin → Events → open the event.**
2. Add a short **recap** (one or two sentences: who came, what happened).
3. Upload **gallery photos** (3–6, a mix of portrait and landscape). They appear on the event page, the homepage journal and the Gallery page.

## Registrations and enquiries
- **Admin → Registrations** lists everyone who booked, with phone, age, experience and notes. Filter by event to build the WhatsApp group.
- **Admin → Enquiries** shows contact messages, collaboration requests and membership applications. Mark them read once handled.

## Website content
**Admin → Website content** covers:
- the hero headline, text and photo
- the About page story, mission, vision, banner and founders
- the programmes (title, status, description, photo)
- **Social proof:** the number of women who have played with FemRise, plus up to 3 member quotes with first name and photo. *Only use real quotes and photos, with the member's permission.*
- the contact email, phone, WhatsApp number and Instagram handle

## Sports
**Admin → Sports**: edit a sport's description and photo, or hide it from the site.

## Photos: tips
- Use real FemRise photos wherever possible. Visitors trust them more than stock images.
- Export as JPEG or WebP, about 2000px on the long side, under 1 MB.
- Ask permission before posting anyone's face.

## Settings only the developer changes (Vercel)
| Setting | Why |
|---|---|
| `ADMIN_PASSWORD` | The admin password. Change it if it's ever shared. |
| `ADMIN_SECRET` | A long random string that signs admin sessions. |
| `NEXT_PUBLIC_SITE_URL` | Set when a custom domain (e.g. https://femrise.club) goes live. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Needed to take payment for paid events. |
| Email provider key, `ADMIN_EMAIL` | Booking confirmations and enquiry alerts. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics. Vercel Analytics works once enabled in the Vercel project. |

## Analytics events
These events are tracked: `register_click`, `registration_complete`, `payment_started`, `payment_success`, `payment_failed`, `enquiry_submitted` and `membership_submitted`. See them in Vercel → Analytics → Events (custom events need a Vercel Pro plan), or in Google Analytics if it's set up.
