# FemRise: AI image prompts for every photo slot

These prompts replace the red/black placeholder figures across the demo site. Each slot below lists **where it shows**, the **aspect ratio** to generate at, **how to upload it**, and the prompt.

Works with Midjourney v7, Imagen 4 / Gemini, GPT-image, Flux 1.1 Pro, Ideogram 3. For Midjourney, append the `--ar` value; for the others, choose the aspect ratio in the UI.

---

## 1. House style (append to EVERY prompt)

> **Style block:** editorial sports photography, shot on a Leica SL2 with a 50mm lens, natural late-afternoon light, warm filmic colour grade with deep crimson and black tones and creamy highlights, subtle 35mm film grain, shallow depth of field, authentic candid moment, real skin texture, modest athletic wear in black, cream and deep red (#7D1111), premium magazine look like a Nike Women or Tracksmith campaign, minimal uncluttered background, no text, no logos, no watermarks

> **Negative prompt** (Flux, SD, Leonardo; for Midjourney use `--no`): text, letters, logos, brand marks, watermark, pink, pastel, glitter, cartoon, 3D render, plastic skin, over-smoothed faces, extra fingers, distorted hands, distorted limbs, revealing clothing, men, crowds, fisheye, oversaturated

**Casting note:** the people should be **Indian women from Hyderabad**, mixed ages (early 20s to late 40s), varied body types and skin tones, natural hair. Show real effort and joy, not posed fitness-model looks. Include some women in modest wear such as leggings, long tees and sports hijabs where natural.

---

## 2. Homepage

### 2.1 Cover hero: the first thing visitors see
- **Where:** full-width hero behind "Driven by sport. United by women." The headline sits **centred in the lower half**, so that area must be calm and dark.
- **Ratio:** 16:9 (generate at 2400×1350 or larger) · `--ar 16:9`
- **Upload:** Admin → Website content → *Hero photo*
> Wide cinematic shot of four Indian women in their 20s and 30s walking side by side toward the camera across an open floodlit sports ground at golden hour in Hyderabad. Black and deep-red athletic wear, one carrying a badminton racket, one a cricket bat over her shoulder, one with a swim towel, laughing and mid-conversation. Low camera angle, the women in the upper-middle of the frame, a long dark foreground of grass falling into shadow at the bottom third for headline text, sun flare behind them, warm crimson sky fading to near-black at the edges, powerful and confident mood.

*Alternative (more abstract):*
> Silhouette of a young Indian woman sprinting on a red running track at dusk, shot from a low side angle, her hair flying, the dramatic deep-crimson sky behind her fading to black, a large area of dark empty track in the lower half, a powerful sense of motion.

### 2.2 "Save your spot" featured event card
- **Where:** the large card under "Next up"; it uses the **next event's cover image** (currently Ride & Rise).
- **Ratio:** 4:5 portrait · `--ar 4:5`
- **Upload:** Admin → Events → edit event → *Cover image*
- Use the matching **event prompt** in section 5.

### 2.3 "Pick your sport" tiles (×7)
- **Where:** a row of tall tiles; the **sport name is printed bottom-left in white**, so keep the lower-left darker.
- **Ratio:** 3:4 portrait · `--ar 3:4`
- **Upload:** Admin → Sports → edit sport → *Photo* (the same image is also used on the Sports page and as the sport page hero)
- Prompts are in section 3.

### 2.4 "Recent sessions" journal stories
- **Where:** past-event stories; each uses that **past event's cover image**.
- **Ratio:** 5:4 for the large first story, 4:3 for the others · `--ar 5:4` / `--ar 4:3`
- **Upload:** Admin → Events → edit past event → *Cover image* plus *Gallery photos*
- Prompts are in section 5.

### 2.5 Closing "Your team is waiting." band
- **Where:** a full-width dark band behind centred white text. It uses the **2nd gallery photo of the latest past event**.
- **Ratio:** 21:9 wide · `--ar 21:9`
- **Upload:** add it as the **second** gallery photo on the most recent past event
> A wide, moody, low-light shot of a group of eight Indian women in a huddle on an indoor badminton court after a session, arms around each other's shoulders, seen from slightly behind and above. Warm tungsten court lights, deep shadows, black and crimson tones, faces partly visible and smiling, a sense of team and belonging, lots of dark negative space in the centre for text.

---

## 3. Sports (tiles, Sports page, and sport page heroes)

Generate each at **3:4** (`--ar 3:4`). The same file also works as the 4:3 card and the sport hero, because the site crops to the centre, so **keep the subject centred** with headroom.

**Swimming**
> An Indian woman in her late 20s in a black full-coverage swimsuit and red swim cap, mid-freestyle stroke in a clear blue outdoor pool, shot from water level, one arm arcing out of the water with droplets frozen in warm evening light, determined expression, the deep-blue water darkening toward the bottom of the frame.

**Horse riding**
> A young Indian woman in a black riding helmet, cream breeches and a deep-red polo shirt riding a bay horse at a gentle trot along a dusty paddock at a riding academy near Hyderabad, golden-hour backlight catching the dust and the horse's mane, calm and confident smile, eucalyptus trees softly blurred behind.

**Badminton**
> An Indian woman in her 30s leaping for a smash on an indoor wooden badminton court, racket raised high, the shuttlecock a blur above her, her ponytail flying, side-lit by warm court lights, the dark background falling off to black, peak-action moment.

**Shooting**
> Close, calm portrait of an Indian woman at an indoor air-rifle shooting range, wearing ear protection and shooting glasses, cheek resting on the rifle stock, one eye focused down the sight. Shallow depth of field, a dark range lane receding behind, a single warm light on her face, an intense quiet focus.

**Pickleball**
> Two Indian women laughing mid-rally on an outdoor pickleball court at sunset, the nearest one in black about to hit a forehand with a wooden paddle, the yellow ball in focus, long shadows across the green court, a warm, joyful, social vibe.

**Cricket**
> An Indian woman batter in cream cricket whites and a deep-red helmet, mid cover-drive in the nets, the bat flowing through, the ball just leaving the bat, the netting softly blurred, dusty golden-hour light at a Hyderabad cricket ground, an athletic, graceful moment.

**Martial arts**
> An Indian woman in a white taekwondo dobok with a black belt throwing a high side kick in a minimalist dojo with wooden floors, a single shaft of window light, a dark background, her hair tied back, a powerful and disciplined freeze-frame of the motion.

*Add a new sport later?* Use this template:
> An Indian woman playing **[sport]**, captured at the peak moment of **[signature action]**, at **[typical venue]** in Hyderabad, warm side light, dark falloff background, + the style block.

---

## 4. About page

### 4.1 Wide banner under the headline
- **Where:** a full-width photo strip (about 60% of the screen tall).
- **Ratio:** 21:9 · `--ar 21:9`
- **Upload:** ⚠️ not uploadable in the admin yet; it needs a small code change (see the note at the end).
> A wide editorial group portrait of ten Indian women of different ages and body types standing in a loose line on a red running track at golden hour, in coordinated black, cream and deep-red sportswear, some holding a racket, a bat, a swim cap or a riding helmet, relaxed, confident and laughing, shot straight on at chest height, a clear evening sky and the stadium softly blurred behind.

### 4.2 Founders' portraits (×2)
- **Ratio:** 4:5 · `--ar 4:5`
- ⚠️ For the **real launch, use real photos of the founders**. AI portraits are fine only for the demo, and must never be presented as real people.
> Editorial portrait of an Indian woman founder in her early 30s, arms loosely crossed, wearing a black athletic jacket over a cream tee, standing courtside at an indoor sports hall, a warm, confident half-smile, soft window light from the side, a dark blurred background, the feel of a magazine profile.

---

## 5. Events (cover plus gallery)

Generate each **cover at 4:5** (`--ar 4:5`). Generate **3–6 gallery shots** per event, mixing 4:5 and 4:3 (`--ar 4:3`).
Upload: Admin → Events → edit event → *Cover image* and *Add gallery photos*.

### Ride & Rise (horse riding)
**Cover:**
> A group of five Indian women in riding helmets standing beside their horses at a stable yard near Hyderabad, one stroking a horse's nose and laughing, golden late-afternoon light, dust in the air, warm earthy tones with deep-red accents, candid and joyful.

**Gallery ideas:**
> A close-up of a woman's hand gently touching a chestnut horse's muzzle, shallow depth of field, warm light.

> A woman riding in a sand arena, an instructor walking alongside holding the lead rope, golden backlight.

> A group selfie moment of women in helmets in front of the stable, genuine laughter, slightly imperfect framing.

### Swim. Dine. Connect. (swimming plus dinner)
**Cover:**
> Four Indian women sitting on the edge of a rooftop swimming pool at dusk, feet in the water, wrapped in black towels, laughing together, the Hyderabad city lights beginning to glow behind them, warm string lights, a deep teal pool with crimson-sky reflections.

**Gallery ideas:**
> A women's swim lesson in a pool, a coach supporting a beginner floating on her back, calm and encouraging, a top-down angle.

> A long candlelit dinner table on a terrace, women in casual evening wear sharing food and laughing, warm bokeh lights.

> A close-up of wet hands toasting with glasses of lime soda at the poolside, golden hour.

### The Smash & Slay (badminton)
**Cover:**
> Two Indian women high-fiving across the net on an indoor badminton court mid-match, big grins, rackets in hand, warm court lighting, a dark background, energetic.

**Gallery ideas:**
> A doubles pair in a ready stance, low angle from behind the baseline, a blurred opponent across the net.

> A coach demonstrating a grip to a small group of women beginners, courtside.

> A shuttlecock and racket resting on a wooden court floor, dramatic side light (detail shot).

### Your Pool Era Starts Here: Beginner Swim Program
**Cover:**
> A confident Indian woman in her 40s in a black swimsuit and cap smiling as she pushes off the pool wall for her first full length, a coach cheering in the background, clear water, warm morning light, triumphant beginner energy.

**Gallery ideas:**
> Beginners holding kickboards in a line at the shallow end, a coach demonstrating, morning light.

> A woman's first unassisted float, eyes closed and serene, top-down shot.

---

## 6. Programs page (×2)
- **Ratio:** 4:3 · `--ar 4:3`
- ⚠️ Not uploadable in the admin yet (see the note at the end).

**Swimming Programme:**
> A coach in the water guiding an adult Indian woman through her first freestyle strokes at a women-only indoor pool, encouraging and patient, soft morning light through high windows, calm blue water.

**Taekwondo for Schools:**
> A group of Indian schoolgirls aged 10–14 in white taekwondo uniforms practising a front kick in unison in a school hall, a female instructor in a black belt leading from the front, determined faces, warm window light.

---

## 7. Gallery page (fallback set)
The Gallery fills itself automatically with every **event gallery photo** uploaded in section 5. To fill it for the demo, upload 3–6 gallery shots per event, mixing 4:5 portrait and 4:3 landscape so the masonry layout looks natural.

---

## 8. Social share image (optional)
- **Ratio:** 1.91:1 (1200×630) · `--ar 1.91:1`
> The cover hero image (2.1) with plenty of plain dark space on the left third, for the FemRise logo to be added afterwards in Canva.

---

## 9. Tips for consistent, premium results
1. **Generate in one session with one seed or style reference.** In Midjourney, use your favourite cover as `--sref` for all the others; in Flux or Leonardo, keep the same seed and style preset. This makes the whole site feel like one photoshoot.
2. **Check hands, rackets, bats and horse legs** at 100% zoom. Regenerate or inpaint any distortions.
3. **Colour-match after generating:** in Lightroom or Canva, add a slight warm grade, lift the blacks a touch and add a little red in the shadows, so every image matches the #7D1111 brand.
4. **Export as WebP or JPEG, about 2000px on the long edge, under 1 MB.** The admin accepts up to 8 MB, but smaller files load faster.
5. **For the demo only:** before launch, replace these with real FemRise event photos, or mark them as illustrative. Don't present AI images as real past events.

---

### Note: two slots are hard-coded
The **About page banner (4.1)** and the **Programs images (6)** don't have upload fields yet. Ask Claude to "add photo uploads for the About banner and Programs" and they'll be added to Admin → Website content.
