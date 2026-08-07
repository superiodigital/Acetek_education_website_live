# AceTek Education — Video Generation Prompts

Motion assets: **four 8-second hero clips** and the **Inside AceTek film**.

Companion to `MEDIA_GENERATION_PROMPTS.md`, which covers the 42 stills. The
global style block, negative prompt, brand palette and "People and place" notes
in that document's §0 apply to every prompt here — they are not repeated. Read
them first, or these clips will not cut together with the stills.

---

## 0. Two things to settle before you generate

### 1. The hero advances every 7 seconds, not 8

`AUTOPLAY_MS` in `app/components/Hero.tsx` is `7000`. An 8-second clip on a
7-second slide never reaches its final second, and the tab progress bar — which
reads its duration from that same constant — would finish a beat early on every
loop.

Pick one:

- **Change the constant to `8000`.** One line. The progress bar follows
  automatically because it is driven by `--autoplay`, so nothing drifts.
  Recommended — you asked for 8 seconds, so make the slide 8 seconds.
- **Generate at 7 seconds.** Keeps the current pacing.

Everything below assumes 8 seconds and `AUTOPLAY_MS = 8000`.

### 2. The hero cannot play video yet

Slides render their image as a CSS background layer (`--slide-img` in
`globals.css`, set per slide in `Hero.tsx`). A background cannot be a video.
Playing these clips needs a `<video>` element behind the copy, with the existing
`.webp` as its `poster`. That is a small change and I can make it — but the
files have to exist first, so generate before wiring.

---

## 1. Motion rules for the hero

These four clips sit **behind the headline, lede and two buttons**. That governs
every decision:

- **The left half must stay quiet _and_ still.** The stills only needed it quiet.
  Motion under text is far more distracting than detail under text — a moving
  edge crossing a letterform is what makes copy unreadable. Keep the subject
  right of centre and keep the left third close to static.
- **One camera move per clip, and a slow one.** Name the move explicitly. Left
  unspecified, every model defaults to a push-in; four push-ins in rotation looks
  like a fault.
- **No cuts inside a clip.** Each is a single continuous take.
- **First and last frame should match.** The clip loops if the viewer lingers
  (hover pauses the carousel but not the video). Frame the move so it returns
  near its start — a slow drift that eases out, not a push that ends somewhere
  new. Cross-fade the last 12 frames into the first in post if the model will not
  cooperate.
- **Nothing that reads as an event.** No one entering frame, no door opening, no
  screen changing state. Ambient texture, not narrative — the slide changes
  before any story could resolve.
- **Silent.** These autoplay muted and must carry no audio track at all.

### Video-specific negative prompt

Append to the global negative block from the stills document:

```
morphing hands, warping faces, melting fingers, flickering text, jittering
edges, speed ramp, whip pan, zoom burst, shaky handheld, rolling shutter wobble,
duplicated limbs, people walking into frame, hard cut, scene change, strobing,
timelapse, hyperlapse, slow-motion water, drone orbit
```

---

## 2. Hero — four 8-second clips

Export each at **1920×1080, 24 fps, 8.0 s**. Poster stays the existing `.webp`,
so nothing flashes before the first frame decodes.

| Slide | Video file | Poster (exists) | Camera move |
|---|---|---|---|
| 1 — Overview | `/media/hero.mp4` | `/media/hero.webp` | Slow drift right, eases to rest |
| 2 — Web Development | `/media/prog-web.mp4` | `/media/prog-web.webp` | Static, motion is in the frame |
| 3 — Digital Marketing | `/media/prog-marketing.mp4` | `/media/prog-marketing.webp` | Very slow push in, 3% travel |
| 4 — Traineeships | `/media/traineeship-workplace.mp4` | `/media/traineeship-workplace.webp` | Slow drift left, eases to rest |

Alternating the moves matters. Four clips with the same gesture read as one long
shot that keeps restarting.

### Slide 1 — `/media/hero.mp4`
*"Learn AI. Build digital skills. Transform your future."*

```
Wide interior of a bright modern training studio in India, eight adult learners
aged 18-30 at pale wood desks with laptops, an instructor mid-sentence beside a
large wall display showing abstract dashboard shapes, warm morning light raking
across the room from tall windows on the right. Camera drifts slowly to the
right across the room and eases to a stop, 8 seconds, single continuous take.
Motion is gentle and ambient: dust in the light shaft, a learner turning their
head slightly, a hand moving on a trackpad. Left third of frame open, softly out
of focus and almost static.
```

**Watch for:** the instructor gesturing too broadly. Ask for "a small
mid-sentence gesture, hands below shoulder height".

### Slide 2 — `/media/prog-web.mp4`
*"Become a modern web developer with AI-powered skills."*

```
Close interior of a web development class, a learner aged 20-28 at a laptop in
the right half of frame, screen glow on their face, abstract code-shaped blocks
on the display with no readable text, a second monitor beside them showing a
soft wireframe layout. Locked-off static camera, 8 seconds, single continuous
take. The only movement is their hands typing, a slow blink, and the faint shift
of light on the screen surface. Warm practical desk lamp against cool daylight,
deep navy and warm amber accents, left third of frame in soft shadow.
```

**Watch for:** hands. Typing is where generated video fails most visibly — extra
fingers, keys that melt. If eight seconds of hands will not hold, frame the hands
out and hold on the face and screen glow instead.

### Slide 3 — `/media/prog-marketing.mp4`
*"Run smarter campaigns with AI."*

```
Two colleagues aged 22-30 at a shared desk in a bright office reviewing an
abstract analytics dashboard on a tablet held between them, one pointing to a
soft chart shape, notebook and coffee on the pale desk surface, large window
behind them out of focus. Very slow push in, no more than three percent travel
across 8 seconds, single continuous take. Movement is small and conversational:
a nod, the tablet tilting slightly, a page turning. Subject sits right of centre,
left third of frame is open desk and soft light.
```

**Watch for:** the dashboard inventing readable numbers. Reinforce with "chart
shapes only, no digits, no words, no axis labels".

### Slide 4 — `/media/traineeship-workplace.mp4`
*"Learn through real workplace experience."*

```
A trainee aged 20-26 at a desk in a small digital agency office, a senior
colleague standing beside them leaning in to review the screen and speaking
quietly, open-plan office softly blurred behind, late afternoon light from the
right. Camera drifts slowly to the left and eases to a stop, 8 seconds, single
continuous take. Motion is calm: the mentor nodding, the trainee scrolling, soft
depth-of-field shift as the camera settles. Left third of frame is quiet office
background, low contrast.
```

**Watch for:** the mentor reading as supervisory rather than collaborative. Add
"both relaxed, shoulders level, no pointing" if it comes out stiff.

---

## 3. Inside AceTek — the campus film

`/media/campus-film.mp4`, referenced in `content.ts` and **still absent**. The
player is `preload="none"`, so today visitors see the poster and nothing breaks.

`MEDIA_GENERATION_PROMPTS.md` §5 already carries the full ten-clip shot list,
post pipeline, music and end-card notes. **Use that as the source of truth** —
what follows only adapts it to the 8-second clip length you asked for.

### The recommendation there still stands

Shoot this if you can. A generated campus film invents a campus that does not
exist, and verifying the campus is precisely why a prospective student presses
play. If you do generate it, do not caption it as your campus.

### Nine clips at 8 seconds

Ten clips at 5–7 s made a 72-second film. Nine clips at 8 s lands in the same
place, so drop one beat rather than stretching all ten — the two classroom beats
(§5 shots 3 and 4) are the pair to merge.

| # | In | Beat | Change from §5 |
|---|---|---|---|
| 1 | 0:00 | Arrival | As written, extended to 8 s |
| 2 | 0:08 | Corridor tracking | As written, extended to 8 s |
| 3 | 0:16 | Classroom wide **+ instructor** | Merge §5 shots 3 and 4: open on the static wide, let the instructor's explanation carry the second half |
| 4 | 0:24 | Hands on keyboard | Hold 8 s only if the hands survive; otherwise cut at 5 s and give the 3 s to shot 5 |
| 5 | 0:32 | Workshop pair | As written |
| 6 | 0:40 | Practical station | As written |
| 7 | 0:48 | Workplace / traineeship | As written — this beat is the caption's third promise, do not cut it |
| 8 | 0:56 | Faces | Four portraits at 2 s each rather than three |
| 9 | 1:04 | Close, pull back | As written, ending on the empty frame for the end card |

Total 1:12. The caption in code promises *"classrooms, workshops and traineeship
partners"* — beats 3, 5–6 and 7 respectively. If a beat gets cut in the edit,
change the caption to match rather than leaving it overstated.

### What changes at 8 seconds

Eight seconds is long for a generated shot. Two consequences:

- **Degradation is cumulative.** Most models hold form for 4–5 seconds, then
  faces drift and hands come apart. Generate 10 seconds and trim the worst two
  rather than generating exactly 8 and keeping a bad tail.
- **Shots need internal movement to justify the length.** A static 8-second clip
  with nothing happening reads as a freeze. Each prompt should name one small
  ongoing action — someone writing, a page turning, light shifting.

---

## 4. Encoding and delivery

| | Hero clips | Campus film |
|---|---|---|
| Resolution | 1920×1080 | 1920×1080 |
| Frame rate | 24 fps | 24 fps |
| Duration | 8.0 s exactly | ~72 s |
| Codec | H.264 High, MP4 | H.264 High, MP4 |
| Quality | CRF 23 | CRF 23 |
| Target size | **under 2.5 MB each** | under 12 MB |
| Audio | **none — strip the track** | optional music |
| `faststart` | yes | yes |

```bash
ffmpeg -i in.mov -t 8 -r 24 -c:v libx264 -profile:v high -crf 23 -pix_fmt yuv420p -an -movflags +faststart out.mp4
```

Size discipline matters more here than anywhere else on the site: four hero clips
load on the homepage, the entry point for most visitors. Ten megabytes of
background video before the first headline is legible is not a trade worth
making. If a clip will not come in under 2.5 MB, slow the camera move before you
drop the resolution — slower motion compresses far better.

A WebM/VP9 sibling saves roughly 30% for browsers that take it, at the cost of a
second encode per clip. Worth it for four files; skip it while iterating.

---

## 5. Accessibility

Two requirements, both mine to implement once the files land:

- **`prefers-reduced-motion`** — serve the existing `.webp` poster and never
  start the video. The carousel already honours this for slide advance; the video
  must honour it too, or a reduced-motion visitor gets the one thing they asked
  not to receive.
- **Decorative, so no captions.** These carry no information not already in the
  headline beside them. Mark them `aria-hidden` and keep them out of the tab
  order. The campus film is different: it has its own caption in code, and if the
  edit ends up carrying information the surrounding copy does not state, it needs
  a text summary near the player.

Contrast is the risk to watch. The scrim gradients over the hero were tuned
against still images; a clip with a bright moving passage can push the headline
below the 4.5:1 minimum mid-playback. Check the worst frame, not the first one,
and deepen the scrim if it fails.
