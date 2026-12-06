# Production Plan: Why Startups Are Ditching Microservices and Moving Back to Monoliths

**Target Composition:** `MicroservicesBenchmark` (`1920x1080`, `60 fps` render / `30 fps` story clock)  
**Target Duration:** `~54–56 seconds` (exact duration locked to measured multi-voice audio + 0.6s cold start + 1.5s tail)  
**Target Pace:** `~150–160 WPM`, `142 words`, `~38 visual beats` (`~1.4s` / `~3.7 words` per beat)

---

## 1. Principles Applied from the 5 Reference Studies

### From `01-script-pattern-study.md` (Script & Pacing)
- **60/40 Narration-to-Dialogue Ratio:** `82` narration words (`57.7%`) and `60` character dialogue / self-talk words (`42.3%`).
- **10-Second Breathing Rule:** Longest continuous narration block is `~6.7s` (`18 words`) before a character interrupts. Dialogue islands stay tight (`2` lines, `3.6s–6.0s`).
- **Short Clause Discipline:** Every sentence breaks into `3–6 word` spoken clauses (`≤ 8 words` per visual beat).
- **Recurring Character + Metaphor Spine:**
  - **Maya** (exhausted DevOps engineer with eyebags, buzzing pager, and coffee mug) anchors the emotional arc from burnout to relief.
  - **The Pizza Kitchen** serves as the physical analogy (14 separate kitchens mailing cheese vs. 1 food-truck oven).
  - **Full-Circle Callback:** The Hook's exact CEO/Maya exchange (`"How fast is our new architecture?" / "Totally decoupled, sir. It barely runs."`) returns at the finale (`"How fast is our new monolith?" / "Still boring, sir. Everything works."`).

### From `02-art-prop-style-study.md` (Art, Lighting & Props)
- **Bright Base Luminance (`120+`):** Clean `#f3f1eb` paper/whiteboard tones and bright warm office/kitchen sets; no muddy full-screen `multiply` tints. Dark `#0d1320` reserved strictly for the glowing `-90%` Prime Video spotlight data stage.
- **4-Layer Depth Stack:**
  - *Layer 0 (Far BG):* `filter: blur(6px)`, low-contrast cubicles / skyline / kitchen shelves.
  - *Layer 1 (Midground Walls):* Crisp `2–3px` strokes (`2016 → 2026` wall calendar, `KUBE` sticky notes, `NETFLIX` poster, whiteboard).
  - *Layer 2 (Foreground Heroes):* Bold `3.5–5px` `#2b2622` outlines, ground contact shadows (`rgba(0,0,0,0.2)`), radial skin gradients, chin crescent shadows, and `1.5px` white rim highlights on outfits/furniture.
  - *Layer 3 (Atmosphere):* Directional spotlight cones, coffee steam curls, and monitor glow blooms.
- **6 Rotating Shot Archetypes:**
  1. Home-Base Startup Office (Side View, revisited with mutating props)
  2. Top-Down Flat-Lay Desk Closeup (`AWS BILL: $48,210` + buzzing pager + tilted diagram)
  3. Physical Metaphor Stage (Pizza Kitchen split with 2.5D parallax)
  4. In-World Process Self-Talk Stage (Microservice Packet Bot running between 4 service booths with live chest LED)
  5. Dark Data Spotlight Stage (Prime Video 20 server racks shrinking to 1 monolith + `-90%`)
  6. B&W Manga Impact Frame (`0.25s`) & Black Kinetic-Type Breather Card (`TextCard`)

### From `03-editing-pace-animation-study.md` (Editing & Choreography)
- **Clause-by-Clause Literalization:** Every `3–6` word VO clause maps to a hard cut, scale punch-in, or staggered pop-on within `1–2` story frames.
- **Staggered `0.20–0.27s` (`6–8f`) Micro-Pops (`staggerPop`):** Multi-service whiteboard boxes, bouncing packets, server racks, and cost bars stagger in rather than appearing together on frame 0.
- **Live Ticking Counters (`<TickerCounter />`):** `40 SERVICES`, `840ms`, `$48,210`, `-90% COST`, `4ms`.
- **5 Transition & Punctuation Tools:** `0.25s` directional whip-pan blurs (`<WhipPan />`), `1.25x–1.45x` punch-in crops, black `TextCard`, `0.25s` B&W radial `<MangaImpact />` flashes, and circular iris wipe.

### From `04-camera-framing-study.md` (Camera & Framing)
- **Upgraded `<CamPro>`:** Supports `curve: "linear" | "easeIO" | "snapIn"` (`6–8f` exponential snap-zoom on punchlines) and controlled shake reserved strictly for the timeout/bill-spike beat.
- **True 2.5D Multi-Layer Parallax:** Horizontal dollies split into `0.35x` far BG, `0.65x` midground, `1.0x` foreground.
- **Progressive Scale Step-Ins (`+25% to +35%`):** Dialogue cuts step from `1.0x` Wide -> `1.3x` Medium -> `1.65x` Tight, enhanced with **OTS Silhouette Foregrounds (`<OtsShoulder />`)** and **2D Rack Focus (`blur(0px) -> blur(7px)`)**.

### From `05-audio-sound-design-study.md` (Audio & Sound Design)
- **4 Distinct Cast Voices + Acoustic Filters:**
  - **Narrator:** Clean, dry documentary voice (`en_US` male/baritone, center mix).
  - **CEO / Founder:** Deeper, slightly warmer/lower-register voice (`pitch/EQ` treatment).
  - **Maya (Engineer):** Distinct female voice (dry weary tone in Acts 1–2, warm relaxed tone in Act 4).
  - **Packet Bot:** Synthetic metallic/chorus filter (`aecho` + bandpass/flanger) for self-talk.
- **Ducked Rhythmic Music Bed:** Custom `kartun-bed.mjs` bed ducked `-12 to -15 dB` under speech, swelling slightly in act gaps, with a **hard silence drop (`0.5s`)** right before the final callback punchline.
- **70%+ Cut-Synced SFX Coverage:** Crisp `whoosh`, `pop`, `tick`, `thud`, `boom`, `riser`, `sparkle`, `mouseClick`, `pageTurn`, `ding` triggered `0–2` frames after visual beats.
- **Loudness Mastering:** Mastered via `ffmpeg loudnorm=I=-14:TP=-2.0:LRA=4` and verified with `ffprobe`.

---

## 2. Full Tagged Script (`~55s`, 142 Words)

| Cue | Est. Time | Mode | Speaker | Line |
|---|---|---|---|---|
| `01` | `0.6s – 4.3s` | **Narration** | Narrator | Startups spent a decade splitting every app into forty tiny microservices. |
| `02` | `4.5s – 6.2s` | **Dialogue (Hook)** | CEO | How fast is our new architecture? |
| `03` | `6.3s – 8.3s` | **Dialogue (Hook)** | Maya | Totally decoupled, sir. It barely runs. |
| `04` | `8.5s – 11.2s` | **Kinetic Card** | Narrator | Now? They're jamming them back together. |
| `05` | `11.5s – 17.8s` | **Narration** | Narrator | Teams saw Netflix run hundreds of services and copied the blueprint—even with five engineers and ten users. |
| `06` | `18.0s – 19.8s` | **Dialogue (Metaphor)** | Founder | Why's a login taking two seconds? |
| `07` | `19.9s – 22.3s` | **Dialogue (Metaphor)** | Maya | Because the oven has to mail the cheese. |
| `08` | `22.6s – 27.9s` | **Narration** | Narrator | Inside one codebase, calling a function takes nanoseconds. Across microservices, every step needs network hops. |
| `09` | `28.1s – 32.0s` | **Self-Talk (Mechanism)** | Packet Bot | Checking auth! Calling billing! Waiting on audit! Oops, timeout—retrying! |
| `10` | `32.1s – 34.0s` | **Dialogue Reaction** | Maya | And the cloud bill just doubled. |
| `11` | `34.3s – 40.5s` | **Narration (Proof)** | Narrator | Prime Video merged microservices back into a monolith and cut infrastructure costs by ninety percent overnight. |
| `12` | `40.7s – 42.3s` | **Dialogue (Turn)** | Founder | Wait—monoliths aren't illegal? |
| `13` | `42.4s – 44.5s` | **Dialogue (Turn)** | Maya | No. They're just boring. And fast. |
| `14` | `44.8s – 50.0s` | **Narration (Nuance)** | Narrator | Microservices solve thousand-engineer politics, not startup speed. One clean modular monolith ships faster every time. |
| `15` | `50.3s – 51.9s` | **Dialogue (Callback)** | CEO | How fast is our new monolith? |
| `16` | `52.3s – 54.6s` | **Dialogue (Callback)** | Maya | Still boring, sir. Everything works. |

*(Note: exact scene boundaries in `src/Microservices/timing.ts` will be pinned to the actual measured audio cue timestamps + word timestamps after audio generation.)*

---

## 3. Beat-by-Beat Visual, Prop, Camera, Transition & SFX Plan

| Scene / Time | Script Beat | Shot Archetype & Layout | Props & Motion Choreography | Camera & Transition | SFX |
|---|---|---|---|---|---|
| **S1: Explosion of Boxes**<br>`0.0s – 4.4s` | *"Startups spent a decade / splitting every app / into forty tiny microservices."* | **Startup War Room (Wide)**<br>4-layer bright office (`#f3f1eb` wall, blurred city skyline BG, whiteboard midground, big `APP` monolith crate foreground). | `0.6s`: Big `APP` block pops in (`pop`).<br>`2.0s`: Crate splits into **40 tangled colored boxes** with red spiderweb arrows staggering in every `4f` + `SERVICES: 1 → 40` ticker. | `CamPro` `1.0x → 1.15x` push-in, then `snapIn` `1.45x` on `"forty tiny microservices"`. | `mouseClick` (`0.0s`), `pop` x6 on box split, `riser` (`2.2s`), `thud` (`3.5s`) |
| **S2: Hook Gag (CEO & Maya)**<br>`4.4s – 8.4s` | CEO: *"How fast is our new architecture?"*<br>Maya: *"Totally decoupled, sir. It barely runs."* | **Home-Base Office (Shot / Reverse-Shot)**<br>CEO behind sleek desk + steaming mug; Maya with eyebags holding buzzing red pager + sweating laptop (`LOADING... 99%`). | `4.5s`: CEO smug grin, leans back (`1.2x` Medium).<br>`6.3s`: Cut to Maya (`1.55x` Tight + OTS CEO shoulder silhouette), laptop sparks/rattles, pager flashes red. | Progressive step-in (`1.2x → 1.55x`), **Rack Focus** from OTS CEO shoulder (`blur(7px)`) to sharp Maya. | `whoosh` (`4.4s`), `tick` x3 (`6.5s`), `pop` (`7.5s`) |
| **S3: Kinetic Breather Card**<br>`8.4s – 11.3s` | *"Now? They're jamming them back together."* | **Black Kinetic-Type Breather Card** (`TextCard`) | Pure `#000` background; crisp `#f6f3ec` `CaveatBrush` words reveal word-by-word synced to VO; tiny glowing box slam icon after `"together."` | Static deadpan hold (`8.5–11.2s`), music bed ducks `50%`. | `whoosh` (`8.4s`), `boom` (`10.2s` on `"together"`) |
| **S4: Netflix Cargo Cult**<br>`11.3s – 17.9s` | *"Teams saw Netflix run hundreds of services and copied the blueprint—even with five engineers and ten users."* | **Split-Perspective Stage -> Startup Desk** | `11.4s`: Left: giant glowing `NETFLIX (800+ SERVICES)` tower with 100 tiny devs; `14.5s`: **0.25s Whip-Pan** right to tiny startup card-table with **5 engineers** (`1,2,3,4,5` pop) + tiny `USERS: 10` counter & huge `K8S` manual. | `CamPro` drift + `0.25s` `<WhipPan dir="left" />` at `14.5s` + `snapIn` onto `USERS: 10` badge. | `sparkle` (`11.5s`), `whoosh` (`14.5s`), `pop` x5 (`15.2s–16.5s`), `thud` (`17.2s`) |
| **S5: Pizza Kitchen Metaphor**<br>`17.9s – 22.5s` | Founder: *"Why's a login taking two seconds?"*<br>Maya: *"Because the oven has to mail the cheese."* | **Physical Metaphor Stage (2.5D Parallax)**<br>Pizza Kitchen: `CRUST STATION` -> `MAILBOX` -> `CHEESE SHACK` -> `OVEN` with dotted delivery lines. | `18.0s`: Founder leans in (`1.25x`).<br>`19.9s`: Parallax pan (`0.35x` kitchen wall, `0.65x` counter, `1.0x` delivery bikes) showing an envelope labeled `CHEESE` riding past `OVEN` while `2.0s` timer ticks up. | **2.5D Parallax Dolly** (`x: 0 → -220px`) + `1.45x` punch-in on Maya holding an envelope of shredded cheese. | `whoosh` (`17.9s`), `pageTurn` (`20.2s`), `pop` (`21.6s`) |
| **S6: Codebase vs. Network Hops**<br>`22.5s – 28.0s` | *"Inside one codebase, calling a function takes nanoseconds. Across microservices, every step needs network hops."* | **Side-by-Side Architecture Split** (`VS` torn-paper divider) | `22.6s`: Left clean green `MONOLITH` (`func() -> 0.0001ms` instant lightning bolt).<br>`25.2s`: Right expands red `MICROSERVICES`: `4` separated server islands connected by bouncing dotted JSON envelopes (`HTTP 50ms + 80ms + 120ms`). | `CamPro` pulls slightly from left (`1.2x`) across divider to right (`1.0x → 1.15x`). | `ding` (`23.4s`), `whoosh` (`25.0s`), `tick` x4 (`25.5–27.5s`) |
| **S7: Process Self-Talk & Bill Spike**<br>`28.0s – 34.1s` | Packet Bot: *"Checking auth! Calling billing! Waiting on audit! Oops, timeout—retrying!"*<br>Maya: *"And the cloud bill just doubled."* | **In-World Network Track -> Flat-Lay Desk Closeup** | `28.1s`: **Packet Bot** (round robot with chest LED `12ms → 840ms`) sprints past 4 booths, puffing white steam, dropping JSON papers.<br>`30.9s`: **0.25s B&W Manga Impact Frame** (`TIMEOUT 504!`) -> cracked monitor.<br>`32.1s`: **Top-Down Flat-Lay Desk** with growing `CLOUD BILL` receipt (`$4,200 → $48,210`), Maya's hand slapping mug down. | Fast tracking cam + **controlled macro shake** (`shake=14`) on timeout -> `MangaImpact` (`7f`) -> top-down flat-lay cut. | `pop` x3 (`28.2–29.8s`), `riser` (`29.8s`), `boom` (`30.9s` impact), `thud` (`32.1s`), `tick` x5 (`32.5–33.6s`) |
| **S8: Prime Video -90% Proof**<br>`34.1s – 40.6s` | *"Prime Video merged microservices back into a monolith and cut infrastructure costs by ninety percent overnight."* | **Dark Data Spotlight Stage** (`#0d1320` + overhead spotlight cone + glowing screen) | `34.2s`: `20` glowing scattered server towers funnel down (`merge` animation) into **1 sleek emerald `MONOLITH` core**.<br>`37.5s`: Giant `-90%` green arrow + ticking `INFRA COST: 100% → 10%` gauge + `PRIME VIDEO` lower-third badge (`LowerThirdBadge`). | Smooth `1.0x → 1.18x` push-in + `snapIn` on `-90%` badge. | `whoosh` (`34.1s`), `sparkle` (`36.0s`), `ding` (`38.2s`), `pop` (`39.0s`) |
| **S9: Founder & Maya Turn**<br>`40.6s – 44.6s` | Founder: *"Wait—monoliths aren't illegal?"*<br>Maya: *"No. They're just boring. And fast."* | **Manga Impact -> Office Reverse-Shot** | `40.7s`: **0.25s B&W Manga Impact** on `"illegal?"` -> Founder wide-eyed (`1.3x`).<br>`42.4s`: Maya (`1.55x`) calmly deletes 39 tangled boxes on tablet -> 1 crisp green check + `4ms` badge. | `MangaImpact` (`6f`) -> progressive scale step-in (`1.3x → 1.55x`). | `boom` (`40.7s`), `mouseClick` (`42.8s`), `sparkle` (`43.6s`) |
| **S10: Modular Monolith Nuance**<br>`44.6s – 50.1s` | *"Microservices solve thousand-engineer politics, not startup speed. One clean modular monolith ships faster every time."* | **Physical Balance Scale -> Clean Modular Blueprint** | `44.7s`: **Physical Seesaw/Scale**: left `1,000-ENG ORG` vs. right `5-ENG STARTUP` (startup side slams up lightly).<br>`47.2s`: **Circular Iris Wipe** into clean **Modular Monolith** block (`AUTH | BILLING | CORE` neatly stacked inside 1 fast box) with rocket ship launch gauge. | `CamPro` `1.05x → 1.0x` + circular iris wipe (`47.2s`). | `thud` (`45.2s`), `whoosh` (`47.2s`), `pop` x3 (`47.8–48.8s`), `sparkle` (`49.4s`) |
| **S11: Full-Circle Callback & Outro**<br>`50.1s – 56.0s` | CEO: *"How fast is our new monolith?"*<br>*(0.4s silence drop)*<br>Maya: *"Still boring, sir. Everything works."* | **Home-Base Office (Callback + Pull-Back)** | Identical framing to Scene 2, **mutated props**: `2026` calendar, red pager is in the trash can, whiteboard shows `1 CLEAN MONOLITH`, laptop glows green `4ms · $120/mo`. Maya sips warm steaming coffee smiling. Pull-back reveals peaceful office + title pill. | Progressive step-in (`1.2x` CEO -> `1.55x` Maya -> `1.0x` wide pull-back) + **0.4s hard silence drop** right before Maya's punchline! | `whoosh` (`50.1s`), **SILENCE DROP** (`51.9–52.3s`), `ding` (`54.0s`), soft bed outro fade |

---

## 4. Voice & Audio Generation Plan

1. **API Check:** Check active `GEMINI_API_KEY` / `GOOGLE_API_KEY` in environment / `~/.zshrc`. (Earlier check showed both commented out in `~/.zshrc`.)
2. **Multi-Voice Generation Strategy:**
   - **Primary Local Neural TTS (Piper) OR High-Contrast macOS `say` + `ffmpeg` Character Filters:**
     - Test downloading 4 distinct `piper` neural voices (`en_US-ryan-medium` / `en_US-lessac-medium` / `en_US-amy-medium` / `en_GB-alan-medium` or `en_US-joe-medium`) into `scripts/piper-voices/` (cached outside `public/`). If Piper voice download is unavailable/offline, fall back cleanly to macOS `say` (`Daniel`, `Fred`/`Ralph`, `Samantha`/`Karen`, `Zarvox`/`Eddy`) with `ffmpeg` pitch/formant/EQ processing.
   - **Per-Character Acoustic Processing (`ffmpeg`):**
     - `narrator`: Clean dry voice, gentle presence (`equalizer=f=3000:t=q:w=1.5:g=2`, `highpass=f=85`), normalized to `-19 dBFS`.
     - `ceo` / `founder`: Deeper smug register (`asetrate=22050*0.92,aresample=22050,atempo=1.087`, warm low-mid boost `+2.5 dB @ 220Hz`).
     - `maya`: Distinct female voice, clean dry (`highpass=f=120`, gentle `3.5kHz` clarity).
     - `packet` (Packet Bot): Synthetic microservice bot (`highpass=f=300,lowpass=f=3600,aecho=0.8:0.88:14:0.42,flanger=delay=2:depth=2:regen=30:speed=1.2`).
3. **Timing Assembly & Word Alignment:**
   - Generate individual WAV/MP3 clips per cue (`01`–`16`), measure exact duration of each clip via `ffprobe`, place each cue with crisp conversational pauses (`0.18s–0.40s`, plus `0.45s` dramatic beat before callback punchline), concatenate into `public/microservices/voice.mp3`, and run `node scripts/transcribe.mjs` (language `en`) + `node scripts/pauses.mjs` so every scene transition & word pop aligns to exact timestamps!
4. **Music Bed & SFX:**
   - Generate `public/microservices/bed.wav` via `node scripts/kartun-bed.mjs public/microservices/bed.wav <DURATION_SECS>`.
   - Automate bed volume in Remotion (`bedVol`): `-13 dB` under speech (`~0.14` gain), ducked `50%` on `TextCard`, and **`0.0` (hard silence drop)** during `[51.9s – 52.3s]` right before Maya's final line.
   - Place SFX cues from `public/benchmark/sfx/` (`boom`, `pop`, `riser`, `sparkle`, `thud`, `tick`) and `@remotion/sfx` (`whoosh`, `mouseClick`, `pageTurn`, `ding`) at `+0` to `+2` story frames on 75%+ of visual beats.
5. **Final Mastering:**
   - Render `out/test.mp4` via `sh scripts/render.sh MicroservicesBenchmark out/test.mp4` and run a loudnorm mastering pass (`I=-14:TP=-2.0:LRA=4`) if needed so final `out/test.mp4` hits broadcast loudness spec (`~-14 LUFS`, `TP <= -2.0 dBFS`), verified with `ffprobe`.
