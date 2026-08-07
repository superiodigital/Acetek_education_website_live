# AceTek Education — Media Generation Prompts

Every image on the site is currently a generated SVG placeholder (~1.3 KB each: a
navy gradient tile with a label). This document holds a production prompt for
each one, plus a shot list for the campus film.

**42 image placeholders + 1 missing video.**

---

## 0. Read this first

### Three categories, three approaches

| | Slots | Approach |
|---|---|---|
| **A — Generate freely** | Hero backdrops, programme cards, project/work thumbnails, timeline imagery | Text-to-image is fine. These are illustrative, not documentary. |
| **B — Generate as interim, replace before launch** | Facilities, campus, about-hero, film poster | An AI image of "a production kitchen" is fine as scaffolding, but the page presents it as *your* campus. Shoot the real thing before you go live. |
| **C — Photograph, do not generate** | The 6 team portraits and the MD portrait | These carry the names of real people (Sudeep Sreedharan, Azmi Danial, Joyce Soh, Yoga Prabhu Sukumar, Seow Thiam Beng, Pushpanathan Veerasamy). A photoreal AI face captioned with a real person's name is a fabricated likeness — a misrepresentation whichever tool made it. Prompts below produce a *clearly non-photographic* silhouette placeholder instead, and there's a headshot brief for the real shoot. |

### Global style block

Append to every category A/B prompt. Keeping it identical across the set is what
makes 42 separate generations read as one commissioned shoot.

```
documentary editorial photography, real training environment, natural daylight
from large windows mixed with warm practical lighting, shallow depth of field,
50mm lens, calm and purposeful mood, candid unposed moment, muted contemporary
colour grade, deep navy and warm amber accents, uncluttered composition with
generous negative space, screens and signage show abstract shapes only with no
readable text, no visible brand logos
```

### Global negative prompt

```
stock-photo grin, thumbs up, handshake, high-five, pointing at screen,
exaggerated gesture, direct eye contact with camera, garbled text, lorem ipsum,
watermark, signature, logo, distorted hands, extra fingers, plastic skin,
oversharpened HDR, heavy vignette, dutch tilt, lens flare, cyberpunk neon,
holographic HUD, glowing brain, humanoid robot, circuit-board overlay, matrix
code rain, blue-orange teal grade, cluttered desk
```

The last five matter most. This is an AI school, and every image generator's
default idea of "AI" is a glowing blue brain or a robot hand. The brand position
is *AI as an everyday working tool*, so the visual language is people at desks
using ordinary software — never sci-fi.

### Brand palette

| Token | Hex | Use |
|---|---|---|
| Deep navy | `#15173b` | Dark band backgrounds |
| Midnight navy | `#1b1e4d` | Surfaces |
| Main navy | `#2c317a` | Primary accent |
| Warm gold | `#fcb040` | The one accent colour — sparingly |
| Neutral canvas | `#f6f7f9` | Light band backgrounds |
| Heading ink | `#14171c` | Text |

Ask for these as "deep navy `#15173b` and warm amber `#fcb040`" in the prompt.
Most models won't hit a hex exactly; grade to match in post.

### Tool flags

- **Midjourney** — append `--ar 16:9 --style raw --stylize 150`. Generate the hero
  first, then reuse its job as `--sref <url>` on every later prompt to lock the
  look. `--seed` alone will not do this across different subjects.
- **Flux / SDXL** — style block in the positive prompt, negative block in the
  negative field. Guidance 3.5–4.5; higher bakes in the plastic stock-photo look.
- **Firefly / Ideogram** — best of the set at legible signage, but you want
  *illegible* signage here, so it has no advantage. Ideogram is the fallback if a
  slot genuinely needs a readable word.
- **Upscale** to the export size in the table, then compress to WebP at q80.
  Target under 250 KB for cards, under 500 KB for full-bleed heroes.

### People and place

Learners are **18–30, predominantly South Asian**, mixed gender, dressed
smart-casual for an Indian campus — the India campus is the one being
photographed. Class sizes read as 8–16, not lecture halls. Rooms are bright and
modern but not corporate-glossy: real furniture, some wear, plants, whiteboards.

### Swapping the files in

The code points at `.svg`. Photos will be `.webp`, so the paths must change:

- `app/data/content.ts` — media paths at lines ~93–204 (hero slides + thumbs),
  ~327/363 (course pages), ~546–553 (projects), ~570–616 (student work),
  ~626–627 (film), ~636–641 (section images)
- `app/data/about.ts` — lines ~20, 35–60, 98, 114–118, 141–200, 238

Or keep the filenames and change only the extension — a find-and-replace of
`.svg"` → `.webp"` in those two files, checking no genuine SVG gets caught.

---

## 1. Home — hero slider

Four full-bleed slides, each with a matching thumbnail that doubles as the slide
indicator. The **thumbnail must be a crop of its own slide**, not a different
scene, or the control stops reading as a preview.

Composition constraint for all four: the headline sits over the left half, so
keep the left third quiet and put the subject right of centre.

### `/media/hero.svg` — slide 1, "Learn AI. Build digital skills."
**16:9 full-bleed · export 2560×1440 · category A**

```
Wide interior of a bright modern training studio in India, eight adult learners
aged 18-30 at pale wood desks with laptops, an instructor mid-sentence beside a
large wall display showing abstract dashboard shapes, warm morning light raking
across the room from tall windows on the right, left third of frame open and
softly out of focus, deep navy and warm amber accents in the furnishing
```

### `/media/prog-web.svg` — slide 2 + Web Development programme card
**16:9 · export 2560×1440 (also renders at 1600×900 in cards) · category A**

```
Over-the-shoulder view of a young developer at a two-monitor desk, one screen
showing abstract coloured code blocks with no readable characters, the other a
website layout wireframe, hands on keyboard mid-keystroke, cool screen light
against warm room light, a colleague blurred in the background, shallow depth of
field on the hands
```

### `/media/prog-marketing.svg` — slide 3 + Digital Marketing programme card
**16:9 · export 2560×1440 · category A**

```
Two marketing students at a shared table reviewing a printed content calendar
and an analytics chart on a tablet, sticky notes and a campaign moodboard on the
wall behind them, one gesturing at the calendar, natural window light from
camera left, warm amber accent in a notebook cover
```

### `/media/traineeship-workplace.svg` — slide 4 + traineeship section
**16:9 · export 2560×1440 · category A**

```
A trainee in smart-casual clothes working at a desk inside a real small digital
agency office, a senior colleague leaning in to review the screen with them,
open-plan office softly out of focus behind, mid-afternoon daylight, the mood is
mentorship rather than supervision
```

### Hero thumbnails
**4:3 · export 800×600 each · category A**

`/media/card-web.svg`, `/media/card-marketing.svg`, `/media/card-traineeship.svg`

Do not generate these. **Crop them from the slide they belong to** — a tight
detail crop (the hands on the keyboard, the content calendar, the two people at
the desk). Slide 1's thumbnail reuses `/media/hero.svg` directly.

---

## 2. Home — sections

### `/media/about-campus.svg` — About section
**4:3 · export 1600×1200 · category B**

```
Three-quarter interior view of a campus common area, learners walking through
and two seated talking on a bench, glass-walled classroom visible behind with a
class in session, bright even daylight, architectural and calm, people small in
frame so the space is the subject
```

### `/media/film-poster.svg` — campus film poster frame
**16:9 · export 2560×1440 · category B**

Pull this from the finished film — a still from the strongest shot, graded, with
the centre clear for the play button. Only generate one if the film is delayed:

```
Wide establishing shot of a training classroom from the back of the room,
learners at desks facing an instructor at a display, warm daylight, cinematic
composition with the centre of frame open and uncluttered
```

### Student work — `/media/work-1.svg` … `work-6.svg`
**4:3 · export 1200×900 each · category A**

These are pieces of student output, not photographs of students. Best result is
to **screenshot real student work** once cohorts run. Until then, render clean UI
mockups. Every prompt gets: `flat UI screenshot mockup, straight-on, no device
frame, no readable body text — use grey placeholder bars, one warm amber accent
element, light neutral background`.

| File | Title | Prompt subject |
|---|---|---|
| `work-1` | Bakery landing page | `mobile-first bakery website landing page, warm bread photography hero, simple menu cards, single-column mobile layout beside a desktop view` |
| `work-2` | Personal portfolio site | `minimal personal portfolio homepage, large name heading, three project thumbnails in a row, generous white space` |
| `work-3` | E-commerce storefront | `e-commerce product grid page with filter sidebar and a cart drawer open, nine product tiles, clean retail layout` |
| `work-4` | Local SEO project | `SEO audit dashboard, keyword ranking table, a rising line chart, local map pack result block` |
| `work-5` | Social media campaign | `social media content calendar grid, one month of post tiles, three platform icons abstracted, colour-coded campaign labels` |
| `work-6` | Email automation flow | `email automation flow builder canvas, connected nodes on a grid, a branch condition, an email preview panel at right` |

### Projects — `/media/project-1.svg` … `project-8.svg`
**4:3 · export 1000×750 each · category A**

Small tiles in a dense grid, so they must read at thumbnail size: one clear
subject, high contrast, no fine detail. Same UI-mockup style block as above.

| File | Label | Prompt subject |
|---|---|---|
| `project-1` | Business Websites | `corporate homepage mockup, hero band with a headline bar and three service cards below` |
| `project-2` | Portfolio Websites | `portfolio grid mockup, six image tiles in a masonry arrangement` |
| `project-3` | Landing Pages | `single-column landing page mockup, hero, benefit row, one prominent amber call-to-action button` |
| `project-4` | E-Commerce Websites | `product detail page mockup, large product image left, price and options right, add-to-cart button` |
| `project-5` | SEO Projects | `search results page mockup with a ranking position indicator and an upward trend chart` |
| `project-6` | Digital Marketing Campaigns | `multi-channel campaign dashboard, four metric tiles above a performance chart` |
| `project-7` | AI Content Strategies | `content brief document mockup beside a topic-cluster diagram of connected nodes` |
| `project-8` | Social Media Campaigns | `three stacked social post cards at different angles, one carousel, one video post, one static` |

---

## 3. Course detail pages

`/courses/ai-assisted-web-development` and `/courses/ai-assisted-digital-marketing`
reuse `prog-web.svg` and `prog-marketing.svg` at 16:9. Nothing new needed — but
they render much larger here than in the home cards, so export at the full
2560×1440 and check the crop holds at desktop width.

---

## 4. About page

⚠️ **Resolve this before commissioning anything.** `app/data/about.ts` describes
AceTek College Singapore — baking, pastry, hospitality, founded 2008 — while the
rest of the site sells AI web development and digital marketing. The facility
prompts below follow `about.ts` as written (kitchens and pastry stations). If the
India campus is actually AI/digital only, those prompts need rewriting to
classrooms and labs, and the copy needs fixing first.

### `/about/hero.svg` — page hero
**40:21, full-bleed · export 2800×1470 · category B**

```
Wide architectural establishing shot of a modern college campus entrance in
India, warm late-afternoon light on the facade, a few students entering, clean
contemporary lines with deep navy and warm amber signage colours, no readable
lettering on the building
```

### Timeline — five milestone images
**2:1 · export 1200×600 each · category A**

Rendered small beside the year, so treat each as a mood image with one legible
idea. A consistent slight desaturation across all five, warming as the years
advance, makes the row read as a progression.

| File | Year | Prompt |
|---|---|---|
| `timeline-2008.svg` | 2008 — born as Cerealtech | `industrial baking laboratory in the late 2000s, stainless steel mixers and test loaves on a rack, technician in a white coat taking a note, slightly desaturated documentary look` |
| `timeline-2020.svg` | 2020 — new home, new name | `moving into a new training campus, unpacked equipment boxes in a bright empty classroom, one person setting up chairs, morning light` |
| `timeline-2024.svg` | 2024 — EduTrust provisional, first international cohort | `a small international cohort of adult students in a classroom, mixed nationalities, mid-discussion around a shared table, warm light` |
| `timeline-2025.svg` | 2025 — 4-year EduTrust certification | `a framed certificate on a clean wall beside a reception desk, shallow depth of field, warm amber accent light, no readable text on the certificate` |
| `timeline-today.svg` | 2026 — India campus opens | `bright new campus interior on opening day, learners at modern desks with laptops, an instructor at a wall display, optimistic warm daylight` |

### `/about/md-portrait.svg` — Managing Director
**4:5 portrait · export 1000×1250 · category C — do not generate a face**

Sudeep Sreedharan is a real person and this portrait carries his name and title.
Commission the photograph:

> Half-body portrait, 85mm, f/2, subject turned slightly off-axis and looking to
> camera, soft window light from the left with a subtle fill, clean mid-tone
> background at least 2m behind so it falls out of focus, business-casual, warm
> neutral grade. Frame with headroom to spare — it crops to 4:5, and the layout
> tolerates a loose crop better than a tight one.

Interim placeholder, if the shoot is weeks out — clearly not a photograph:

```
flat vector portrait placeholder, deep navy #15173b background, a single
centred abstract head-and-shoulders silhouette in a lighter navy, no facial
features whatsoever, generous margin, minimal geometric style
```

### `/about/team-*.svg` — six board and management portraits
**1:1 square · export 800×800 each · category C — do not generate faces**

`team-sudeep`, `team-azmi`, `team-joyce`, `team-yoga`, `team-seow`, `team-pushpa`

Same reasoning as the MD portrait — six named individuals. Shoot all six in one
session so lighting and background match; a grid of portraits shot separately
looks wrong immediately.

> Square crop, 85mm, f/2.8, identical background and light for every subject,
> shoulders squared to camera and head slightly turned, eye-level, neutral warm
> background. Keep 15% margin around the head — the layout crops to a circle at
> some breakpoints.

Interim placeholder — generate one file, duplicate it six times. Don't try to
render initials; most models mangle letterforms and a plain silhouette is safer:

```
flat vector avatar placeholder, square, deep navy #15173b background, centred
abstract head-and-shoulders silhouette in lighter navy, no facial features, thin
warm amber ring inset from the edge, minimal geometric style
```

### `/about/facility-1.svg` … `facility-5.svg`
**`facility-1` is 1:1 (export 1200×1200); `2`–`5` are 4:3 (export 1200×900) · category B**

`facility-1` renders larger than the rest, so give it the strongest scene.

| File | Alt text in code | Prompt |
|---|---|---|
| `facility-1` | Production kitchen | `professional production kitchen in a training college, stainless steel benches and gas ranges, two students in chef whites working at a bench, overhead lighting plus daylight, clean and busy but not chaotic` |
| `facility-2` | Pastry station | `pastry training station, marble worktop with piping bags and dough, a student's hands shaping pastry in the foreground, warm focused light, shallow depth of field` |
| `facility-3` | Digital marketing lab | `computer lab with rows of monitors showing abstract dashboard shapes, six students working, instructor walking the aisle, cool screen light balanced with warm ceiling light` |
| `facility-4` | Hospitality service space | `training restaurant service area, set tables with folded linen, a student in service uniform arranging cutlery, soft evening light through blinds` |
| `facility-5` | Classroom | `bright modern classroom, curved desks facing a wall display, twelve adult learners, instructor mid-explanation, large windows on the left` |

### `/about/overseas-centre.svg` — Singapore roots
**17:12 · export 1400×988 · category B**

```
Exterior of a modern education building in Singapore, tropical greenery and
clean tiled forecourt, mid-morning light, people walking past at small scale,
architectural photography, no readable signage
```

---

## 5. The campus film

`/media/campus-film.mp4` — referenced in `content.ts:627`, **file does not exist**.
The player is `preload="none"`, so its absence costs nothing today: visitors see
the poster and playback simply fails if pressed. It is the single highest-value
asset on this list.

**Target: 60–75 seconds, 1920×1080, H.264, under 12 MB, no dialogue.** No dialogue
means no lip-sync problem, no re-shoot when copy changes, and it works muted —
which is how most of it will be watched.

Caption in code: *"A short walkthrough of our classrooms, workshops and
traineeship partners."* The edit must actually deliver those three beats.

### Strong recommendation

Shoot this. A real 70-second walkthrough outperforms a generated one, and
generated video has a specific failure mode here: it invents a campus that
doesn't exist, which is exactly what a prospective student is trying to verify.
If you do generate it, don't caption it as your campus.

### Generated version — shot list

Current models produce 5–8 second clips, so this is ten clips cut together. Each
prompt takes the global style block. Add `static camera` or the named move; left
unspecified, every model drifts into a slow push-in, and ten of those in a row is
unwatchable.

| # | Sec | Beat | Prompt |
|---|---|---|---|
| 1 | 0–6 | Arrival | `slow push in toward the glass entrance of a modern college building, morning light, two students walking in through the doors, handheld with slight natural movement` |
| 2 | 6–13 | Corridor | `steady tracking shot moving forward along a bright campus corridor past glass-walled classrooms with classes in session inside, natural daylight` |
| 3 | 13–20 | Classroom wide | `static wide shot from the back of a classroom, twelve adult learners at desks facing an instructor at a wall display, warm daylight from the left` |
| 4 | 20–27 | Instructor | `medium shot of an instructor mid-explanation beside a display, gesturing to abstract diagram shapes, gentle handheld, not looking at camera` |
| 5 | 27–34 | Hands on keyboard | `close-up of hands typing on a laptop keyboard, screen glow on the fingers, abstract code shapes reflected, shallow depth of field, static` |
| 6 | 34–41 | Workshop | `two students at a shared desk turning a laptop toward each other to compare work, natural conversation, slow drift right` |
| 7 | 41–48 | Practical station | `over-the-shoulder of a student at a hands-on training station, focused work with their hands, warm practical lighting, static` |
| 8 | 48–55 | Workplace | `trainee at a desk in a small digital agency office, senior colleague leaning in to review the screen, open-plan office soft behind, slow push in` |
| 9 | 55–64 | Faces | `three quick static portraits of individual adult learners looking up from their work and smiling naturally at something off-camera, each held two seconds` |
| 10 | 64–72 | Close | `wide shot of the campus common area in late-afternoon light, students moving through, slow pull back, unhurried` |

### Post

- **Grade** every clip to one LUT — deep navy shadows, warm amber highlights,
  mid-contrast. Generated clips vary wildly in colour; this is what unifies them.
- **Cut on movement**, 5–7 seconds a shot. The face trio in shot 9 goes faster.
- **Music**: acoustic-electronic, 90–100 bpm, gentle build, no drop, no vocals.
  Licence it properly — Artlist, Musicbed, Epidemic.
- **Text**: one lower-third at 0:04 and one end card. Add these in the editor, not
  the prompt — every model still garbles rendered type.
- **End card** on `#15173b` with the wordmark and `acetekedu.com`.
- **Poster frame**: export a still from shot 3 or 10 with the centre clear, save
  as `/media/film-poster.webp`, update `content.ts:626`.

### Accessibility

No dialogue means no captions needed, but add a short text summary near the
player if the film ends up carrying information not stated in the surrounding
copy. As specced it's atmospheric only, so the existing caption is sufficient.

---

## 6. Checklist

| # | File | Ratio | Export | Cat |
|---|---|---|---|---|
| 1 | `media/hero.svg` | 16:9 | 2560×1440 | A |
| 2 | `media/prog-web.svg` | 16:9 | 2560×1440 | A |
| 3 | `media/prog-marketing.svg` | 16:9 | 2560×1440 | A |
| 4 | `media/traineeship-workplace.svg` | 16:9 | 2560×1440 | A |
| 5–7 | `media/card-{web,marketing,traineeship}.svg` | 4:3 | 800×600 | crop |
| 8 | `media/about-campus.svg` | 4:3 | 1600×1200 | B |
| 9 | `media/film-poster.svg` | 16:9 | 2560×1440 | B |
| 10–15 | `media/work-1…6.svg` | 4:3 | 1200×900 | A |
| 16–23 | `media/project-1…8.svg` | 4:3 | 1000×750 | A |
| 24 | `about/hero.svg` | 40:21 | 2800×1470 | B |
| 25–29 | `about/timeline-*.svg` | 2:1 | 1200×600 | A |
| 30 | `about/md-portrait.svg` | 4:5 | 1000×1250 | **C** |
| 31–36 | `about/team-*.svg` | 1:1 | 800×800 | **C** |
| 37 | `about/facility-1.svg` | 1:1 | 1200×1200 | B |
| 38–41 | `about/facility-2…5.svg` | 4:3 | 1200×900 | B |
| 42 | `about/overseas-centre.svg` | 17:12 | 1400×988 | B |
| 43 | `media/campus-film.mp4` | 16:9 | 1920×1080 | shoot |

**Order of work:** hero → programme cards → facilities → team photos → film →
project and work tiles. The first four are above the fold on the pages that
matter; the tile grids are small and can stay as placeholders longest.
