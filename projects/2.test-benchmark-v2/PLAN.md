# Project Plan: Why Startups Are Ditching Microservices and Moving Back to Monoliths

**Target Duration:** ~50–54 seconds (1,500–1,620 story frames @ 30fps story clock, rendered at 60fps)  
**Composition ID:** `MicroservicesBenchmark` (`1920x1080`, `60fps`)  
**Output:** `out/test.mp4`

---

## 1. Principles Applied from the 5 Study Notes

### From `01-script-pattern-study.md` (Script & Dialogue Rhythm)
- **60/40 Narration-to-Dialogue Ratio:** ~72 words Narration (`60%`) vs. ~48 words Character Dialogue & Self-Talk (`40%`) across 120 total words (~150–160 WPM with crisp breath pauses).
- **10-Second Breathing Rule:** Narration never runs longer than 8 seconds without a character interrupting (CEO/Founder, Senior Engineer Maya, or Service Bot).
- **Short Clause Discipline (`<= 8 words` per cue):** Every spoken beat is 3–8 words so delivery stays steady and punchy without rushed sprints.
- **60s Micro-Episode Compression:** Budgets exactly **1 Hook Gag** (1-button login blocked by 12 teams, paid off at the finale), **1 Central Physical Metaphor** (12 separate kitchens with couriers vs. 1 kitchen counter), **1 Self-Talk Micro-Play** (Service Bot muttering retries aloud), and **1 Real-World Proof** (Amazon Prime Video cutting infrastructure costs by 90% with an audience-disbelief reaction).
- **1-to-1 Role-to-Voice Mapping:** 4 distinct characters mapped to 4 distinct voices (`NARRATOR`, `FOUNDER`, `MAYA`, `BOT`).

### From `02-art-prop-style-study.md` (Art, Lighting & Prop Storytelling)
- **Bright Base Lighting (Lum ~125–145):** Clean warm interiors (`#ede7da` / `#e3ddd0`), muted ~30% backgrounds, zero muddy full-screen dark `multiply` overlays. Saturated focal colors (`#dc2626` red alerts/bills, `#16a34a` green `-90%` / `4ms` wins, `#f59e0b` gold badges) pop cleanly.
- **4-Layer Depth Stack (Glitch-Free):**
  - *Layer 0 (Far BG):* Desaturated, low-contrast shapes with no heavy dark outlines + subtle translucent glass veil (`NO CSS filter: blur()` inside `<Cam>` to prevent macOS Chromium 3x3 mosaic glitches).
  - *Layer 1 (Midground Walls):* 2.5px strokes, wall calendar, whiteboard (`47 SERVICES` -> `1 MONOLITH`), server LEDs.
  - *Layer 2 (Foreground Heroes):* Bold `#18181b` `3.5–4.5px` strokes, ground contact shadows, radial face shading + chin shadow + 1.5px white rim highlights on leather chairs, desks, and robot chassis.
  - *Layer 3 (Atmosphere):* Soft directional spotlight cones, steam curls, and screen glows.
- **Upgraded `Guy` (`src/Microservices/guy.tsx`):** Fixed `hair="bob"` top skull coverage (`y=-348` control points), radial face shading, rim highlights on outfits, and `stressed` eyebag toggle.
- **6 Shot Archetype Rotation:** Rotates across (1) Home-Base Startup Office, (2) Top-Down Flat-Lay Architecture Blueprint & PagerDuty Desk, (3) Physical 12-Kitchen Metaphor Stage, (4) Server Room & Micro-Play, (5) Case Study Stage (`PRIME VIDEO · 2023` + `LowerThirdBadge`), (6) Black Kinetic-Type Breather Card + B&W Manga Speedline Impact Frames.

### From `03-editing-pace-animation-study.md` (Pace & Choreography)
- **3–4 Words Per Visual Beat:** ~36 visual beats across ~52s (~1.4s median per beat). Even 3s shots include staggered `0.25s` (`7–8f`) pop-ons or live ticking counters.
- **True Dual-Scene 0.25s Whip-Pans:** Horizontal `translateX` handoffs with SVG speed streaks across major location jumps (no CSS blur).
- **Speech-Gated Lip-Sync:** `talk={isCueSpeaking(f, speaker)}` driven strictly by measured `cues.json` intervals from generated TTS audio.
- **Smooth 30fps Story Clock @ 60fps Render:** Crisp pans, springs, and live `TickerCounter` numbers.

### From `04-camera-framing-study.md` (Camera & Framing)
- **True 2.5D `<ParallaxLayer>`:** Far BG (`depth=0.35`), Midground (`depth=0.65`), and Foreground+Floor (`depth=1.0`) on horizontal pans (`>= 240px` sweep in the 12-Kitchen pan).
- **Progressive Scale Step-Ins (`+25%` to `+35%`):** Dialogue cuts step from Wide (`1.0x`) -> Medium (`1.28x`) -> Tight (`1.62x`) so cuts never feel like jump cuts.
- **6–8 Frame `snapIn` Punctuation + True Macro (`z=2.8`):** Holds clean, snaps on keyword punchlines; zooms to `2.8x` with controlled `shake=14` strictly on the `TIMEOUT 4,200ms` bot crisis beat.

### From `05-audio-sound-design-study.md` (Audio & Mastering)
- **4 Distinct Multi-Voice TTS Roles + 150ms Tail Pad:** Prevents clipped final consonants (`"microservices"`, `"monolith"`, `"percent"`).
- **Intelligible Bot Processing:** Crisp metallic comb/echo (`aecho=0.8:0.75:6:0.35,highpass=f=220`) without heavy flanger smearing.
- **Filtered Music Bed:** `kartun-bed.mjs` passed through `highpass=f=60,lowpass=f=2600` to eliminate `17 kHz` white-noise shaker clicks; ducked to `0.09` under VO, rising to `0.22` in gaps, with a **0.45s hard silence drop** right before the final callback punchline (`"Huh. Basically magic."`).
- **75%+ Cut-Synced SFX + Final Mastering:** `whoosh`, `pop`, `tick`, `thud`, `boom`, `riser`, `sparkle`, `mouseClick`, `pageTurn`, `shutterModern` synced at `+0` to `+2` story frames; final MP4 normalized with `loudnorm=I=-14:TP=-2.0:LRA=4`.

---

## 2. Full Script (Tagged by Mode & Speaker)

**Total:** 120 words (`72` Narration = `60%`, `48` Character Dialogue/Self-Talk = `40%`)  
**Estimated Spoken + Pauses Runtime:** ~51–53s (plus `1.0s` cold-open lead-in and `1.5s` end hold = ~54s)

| Cue # | Mode | Speaker | Line | Words | Est. Window (s) |
|---|---|---|---|---:|---|
| 01 | Narration | `NARRATOR` | Startups split simple apps into dozens of microservices. | 8 | `1.0 – 3.9` |
| 02 | Narration | `NARRATOR` | Because Big Tech made it look free. | 7 | `4.1 – 6.4` |
| 03 | Dialogue | `FOUNDER` | How's the one-button login update? | 5 | `6.7 – 8.7` |
| 04 | Dialogue | `MAYA` | Waiting on twelve teams. And four queues. | 7 | `8.9 – 11.4` |
| 05 | Dialogue | `FOUNDER` | Great! We're scale-ready. | 4 | `11.6 – 13.4` |
| 06 | Narration | `NARRATOR` | Imagine cooking one burger across twelve separate kitchens. | 8 | `14.0 – 17.2` |
| 07 | Narration | `NARRATOR` | Every slice of cheese needs a courier. | 7 | `17.4 – 19.8` |
| 08 | Narration | `NARRATOR` | Latency piles up before users even click. | 7 | `20.0 – 22.7` |
| 09 | Dialogue | `MAYA` | Just save one user profile. | 5 | `23.1 – 24.9` |
| 10 | Self-Talk | `BOT` | Calling Auth. Pinging Billing. Timeout. Retrying all twelve. | 8 | `25.1 – 28.8` |
| 11 | Dialogue | `MAYA` | It's one database row! | 4 | `29.0 – 30.8` |
| 12 | Narration | `NARRATOR` | Amazon Prime Video moved one key service back. | 8 | `31.4 – 34.4` |
| 13 | Narration | `NARRATOR` | Back into a single monolith. | 5 | `34.6 – 36.6` |
| 14 | Narration | `NARRATOR` | Their cloud bill dropped ninety percent. | 6 | `36.8 – 39.2` |
| 15 | Dialogue | `FOUNDER` | Wait—ninety percent?! | 3 | `39.4 – 41.0` |
| 16 | Narration | `NARRATOR` | No network hops. Just function calls in memory. | 8 | `41.3 – 44.3` |
| 17 | Narration | `NARRATOR` | Microservices solve giant team bottlenecks. | 5 | `44.8 – 47.4` |
| 18 | Narration | `NARRATOR` | Not five-person startups. | 3 | `47.6 – 49.3` |
| 19 | Dialogue | `FOUNDER` | How's the new checkout? | 4 | `49.7 – 51.3` |
| 20 | Dialogue | `MAYA` | Shipped before lunch. One deploy. | 5 | `51.5 – 53.5` |
| 21 | Dialogue | `FOUNDER` | Huh. Basically magic. | 3 | `54.0 – 55.6` |

*(Exact frame timings in `src/Microservices/timing.ts` will be calibrated directly from measured `cues.json` + `words.json` after TTS synthesis.)*

---

## 3. Beat-by-Beat Visual, Prop, Camera, Transition & SFX Plan

| Time (s) | Scene / Archetype | Visual & Props | Camera & Motion | Transition | SFX Cue |
|---|---|---|---|---|---|
| `0.0 – 1.0` | **S1A: Cold Open Blueprint** (Top-Down Flat-Lay) | Overhead desk: wooden surface, steaming mug, clean `APP.TS` box on blueprint paper; suddenly cracks into red dotted micro-boxes. | Smooth zoom-out `1.28x -> 1.0x` | Hard cut on `1.0s` | `mouseClick` (`0.0s`), `pop` (`0.4s`) |
| `1.0 – 4.1` | **S1B: Blueprint Explosion** (Top-Down Flat-Lay) | Staggered `0.25s` pop-on of `AUTH`, `BILLING`, `USERS`, `QUEUE`, `CACHE`, `NOTIFY` + `47 SERVICES` counter ticking `1 -> 47` + red tangled arrows. | Slow push-in `1.0x -> 1.15x` + 7f `snapIn` at `3.7s` | Hard cut | `pop` x6 staggered, `tick` on counter |
| `4.1 – 6.6` | **S1C: Big Tech Mirage** (Stage / Keynotes) | Glowing `BIG TECH SCALE` pedestal with cloud-server monolith icons floating above `FREE? $0` neon tag; small startup founder admiring from below. | Pull-back `1.2x -> 1.0x` | Hard cut to Office | `sparkle` (`4.2s`), `riser` (`5.6s`) |
| `6.6 – 8.8` | **S2A: Office Wide — Hook** (Home-Base Set) | Bright startup office: glass wall w/ desaturated open-plan desks behind, whiteboard `47 MICROSERVICES`, Founder seated smugly with coffee mug, Maya across desk at laptop. | Wide `1.0x` (`cx=960`) | Hard cut | `pageTurn` (`6.7s`) |
| `8.8 – 11.5` | **S2B: Office Medium — Maya** (Home-Base Set) | Progressive step-in onto Maya: red `12 TEAMS` + `4 QUEUES` badges pop above her laptop; stressed eyebags + overflowing coffee cups. | Medium `1.32x` (`cx=640`, `+32%` jump) | Hard cut | `pop` x2 (`9.6s`, `10.5s`) |
| `11.5 – 13.7` | **S2C: Office Tight — Founder** (Home-Base Set) | Tight on smug Founder kicking back in leather chair with rim highlight; `SCALE-READY` stamp slams onto whiteboard. | Tight `1.65x` (`cx=1320`, `+25%` jump) | **0.25s Whip-Pan** (`13.7s`) | `thud` (`12.4s`), `whoosh` (`13.65s`) |
| `13.7 – 17.3` | **S3A: The 12-Kitchen Relay** (Physical Metaphor Stage) | 2.5D parallax restaurant hall: far wall menu (`BURGER ORDER #1`), midground 12 numbered kitchen stalls (`K1..K12`), foreground counter where couriers pass a bun box. | True 2.5D pan `camX` `-160 -> +160` (`0.35 / 0.65 / 1.0`) | Hard cut | `pop` (`14.5s`, `15.5s`) |
| `17.3 – 20.0` | **S3B: Cheese Courier** (Physical Metaphor Stage) | Delivery courier on scooter holding a single slice of yellow cheese stamped `{JSON}` stuck at a `YAML TOLL` gate; burger still unassembled. | Medium push `1.15x -> 1.32x` | Hard cut | `tick` (`17.6s`), `thud` (`18.9s`) |
| `20.0 – 23.0` | **S3C: Latency Pile-Up** (Physical Metaphor Stage + Ticker) | Tall stack of red `MS` latency blocks & `LATENCY` ticker (`12ms -> 340ms -> 890ms`) towering next to an untouched plate while user cursor hovers. | Pull-back `1.3x -> 1.0x` | **0.25s Whip-Pan** (`22.85s`) | `tick` x4 rising, `whoosh` (`22.85s`) |
| `23.0 – 25.0` | **S4A: Server Room Prompt** (Server Room + Bot) | Grounded server room (blinking blue racks, floor shadows); Maya taps laptop (`SAVE USER`) facing the Service Bot (`12ms` chest LED). | Wide-Medium `1.08x` | Hard cut | `mouseClick` (`23.2s`) |
| `25.0 – 27.2` | **S4B: Bot Self-Talk Cascade** (Server Room) | Service Bot rolls right, spitting floating JSON envelopes (`AUTH`, `BILLING`, `CACHE`) + rising white steam puffs; chest LED ticks `12ms -> 640ms`. | Tracking pan + push `1.28x` | **0.23s Manga Speedlines** (`27.1s`) | `pop` x3 (`25.2, 26.0, 26.6s`) |
| `27.2 – 29.0` | **S4C: TIMEOUT Macro Crisis** (Extreme Macro `2.8x`) | **7f B&W Manga Impact Frame** (`TIMEOUT!`) -> Extreme Macro `2.8x` on Bot chest LED (`TIMEOUT! 4,200ms`, faint worried Maya reflection on glass) + `RETRY x12` red flash. | Extreme Macro `2.8x` + controlled `shake=14` | Hard cut | `boom` (`27.15s`), `tick` x3 (`27.8s`) |
| `29.0 – 31.3` | **S4D: One Database Row!** (Server Room Reaction) | Cut back to Maya buried under falling JSON envelopes, pointing at a single tiny `1 ROW` table cell (`ID | NAME`). | Medium-Tight `1.45x` on Maya | **0.25s Whip-Pan** (`31.15s`) | `thud` (`29.3s`), `whoosh` (`31.15s`) |
| `31.3 – 34.5` | **S5A: Prime Video Case Study** (Press / Studio Stage) | Dark studio spotlight + `PRIME VIDEO · 2023` `LowerThirdBadge`; split diagram showing tangled distributed swarm snapping into one clean teal block. | Push-in `1.0x -> 1.16x` | Hard cut | `shutterModern` (`31.5s`), `pop` (`33.2s`) |
| `34.5 – 36.7` | **S5B: Black Breather Card** (Kinetic Type) | Pure `#000` breather card: word-by-word `CaveatBrush` reveal: `"Back into a single monolith."` | Static crisp hold (`1.0x`) | Hard cut | `whoosh` (`34.45s`) |
| `36.7 – 39.3` | **S5C: -90% Cloud Bill Stage** (Physical Data Stage) | Grounded studio stage: giant airport split-flap board (`CLOUD COST: -90%`) + towering `$48,000` receipt shrinking down to `$4,800` in green. | Push-in `1.0x -> 1.22x` + 6f `snapIn` at `38.5s` | Hard cut | `tick` x4 countdown, `sparkle` (`38.6s`) |
| `39.3 – 41.2` | **S5D: Founder Shock Reaction** (Home-Base Office Tight) | Cut to Founder leaning forward, eyes wide, mug tilted, stammering `"Wait—ninety percent?!"` with subtle `0.2s` manga speedline burst behind head. | Tight `1.7x` (`cx=1320`) | Hard cut | `pop` (`39.4s`) |
| `41.2 – 44.6` | **S5E: In-Memory Speed** (Clean Monolith Counter) | Inside-the-box clean modular counter: 1 chef sliding a finished burger straight across a steel pass (`0.2ms · IN MEMORY`) with zero delivery vans. | Smooth slide pan (`1.1x`) | Hard cut | `sparkle` (`42.8s`) |
| `44.6 – 49.5` | **S6A: The Nuanced Scale** (Physical Balance Scale Stage) | Grounded studio balance scale: `1,000 ENGINEERS` (heavy multi-team tower) vs. `5-PERSON STARTUP` (one sleek monolith box). Right side clicks green. | Pull-back `1.22x -> 1.0x` | **0.25s Whip-Pan** (`49.35s`) | `thud` (`45.2s`), `pop` (`47.8s`), `whoosh` (`49.35s`) |
| `49.5 – 53.5` | **S6B: Office Callback — One Deploy** (Home-Base Office) | Same Startup Office (wall calendar now `Q4`, whiteboard wiped to `1 MODULAR MONOLITH`, trash can empty, `LATENCY: 4ms`, `DEPLOYS: 1`). Maya smiles calmly (`"Shipped before lunch. One deploy."`). | Medium `1.25x` (`cx=840`) | Hard cut (and **0.45s Silence Drop** in bed) | `sparkle` (`52.5s`), `ding` (`53.1s`) |
| `53.5 – 56.8` | **S6C: Final Punchline & Outro** (Home-Base Office Pull-Back) | Tight on Founder (`"Huh. Basically magic."`), then wide pull-back showing calm productive office, subtle subscribe/end badge fade out. | Tight `1.6x` -> Pull-back `1.0x` | Fade to black (`0.5s`) | `pop` (`54.0s`), `mouseClick` (`55.2s`) |

---

## 4. Voice & Audio Generation Plan

1. **TTS Engine Selection:**
   - Checked `~/.zshrc` and environment: `GEMINI_API_KEY` and `GOOGLE_API_KEY` are not active (commented out).
   - **Primary Engine:** Local neural **Piper TTS (`piper-tts` 1.8.0)** with 4 distinct English voice models (downloaded via `python3 -m piper.download_voices` into `scripts/piper-voices/`):
     - `NARRATOR`: `en_US-ryan-medium` (clear documentary baritone)
     - `FOUNDER`: `en_GB-alan-medium` or `en_US-joe-medium` (confident, slightly deeper founder cadence)
     - `MAYA`: `en_US-amy-medium` or `en_US-lessac-medium` (crisp female lead)
     - `BOT`: `en_US-arctic-medium` or `en_US-danny-low` + intelligible robot filter (`aecho=0.8:0.75:6:0.35,highpass=f=220`)
   - **Fallback Engine (if model download fails):** macOS `say` (`Daniel` for Narrator, `Reed (English (US))` / `Eddy` with slight pitch-shift for Founder, `Samantha` / `Karen` for Maya, `Fred` / `Samantha` + comb filter for Bot).
2. **Concatenation & Timing Alignment (`scripts/build-audio.mjs`):**
   - Generate each of the 21 cues individually as WAV (`24kHz` or `44.1kHz` mono).
   - Pad every cue with **150ms trailing silence** (`apad=pad_dur=0.15`) so final consonants are never clipped.
   - Normalize each cue to `-19 dBFS` speech median before stitching with exact planned inter-cue pauses (`0.15–0.25s` within islands, `0.4–0.6s` across act turns) into `public/microservices/voice.mp3`.
   - Record exact `startSec` and `endSec` of every cue into `public/microservices/cues.json` (used directly by `src/Microservices/timing.ts` for lip-sync and scene alignment!).
   - Run `node scripts/transcribe.mjs public/microservices/voice.mp3 public/microservices/words.json en small` to get exact word-level timestamps for `TextCard` kinetic reveal and beat alignment.
3. **Music Bed & Mixing:**
   - Generate raw bed via `node scripts/kartun-bed.mjs public/microservices/_raw_bed.wav <duration>`.
   - Filter out the `17 kHz` white-noise shaker spike:
     `ffmpeg -y -i public/microservices/_raw_bed.wav -af "highpass=f=60,lowpass=f=2600" public/microservices/bed.wav`
   - In Remotion: bed volume `0.09` under speech, `0.22` in gaps >0.6s, `0.00` during the `0.45s` silence drop before Cue 21 (`"Huh. Basically magic."`).
4. **Post-Render Loudness Master:**
   - `ffmpeg -y -i out/raw.mp4 -c:v copy -af "loudnorm=I=-14:TP=-2.0:LRA=4" -c:a aac -b:a 192k out/test.mp4`
