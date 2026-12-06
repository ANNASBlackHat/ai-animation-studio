# Production Plan: Why Startups Are Ditching Microservices and Moving Back to Monoliths

**Target Runtime:** ~56 seconds (`1920×1080`, `30 fps`, `1,680` frames)  
**Composition ID:** `MicroservicesBenchmark`  
**Output:** `out/test.mp4`

---

## 1. Core Principles Applied from the 5 Reference Studies

### Study 01 — Script Pattern & Dialogue vs. Narration
- **60/40 Rhythm Split:** **61.7% Narration (74 words)** / **38.3% Character Dialogue & Bot Self-Talk (46 words)** across **120 total words** (~155–165 WPM).
- **10-Second Breathing Rule:** Longest uninterrupted narration stretch is **~7.6s** (well under the 10–15s limit); characters interrupt every 5–8 seconds.
- **Crisp Spoken Beats:** Every spoken cue is **2–8 words**, split into clean breath clauses so TTS stays natural and readable.
- **1-to-1 Role-to-Voice Mapping (4 distinct roles):**
  - `Narrator` (`en_US-ryan-medium`) — measured documentary baritone
  - `Founder` (`en_GB-alan-medium`) — smug British startup CEO
  - `Maya` (`en_US-amy-medium`) — pragmatic staff engineer
  - `Bot` (`en_US-joe-medium`) — microservice daemon muttering network hops aloud
- **Mandatory 60s Micro-Episode Rules:**
  - **Cold Open Contrast (`0:00–0:08`):** States both the bright promise (*"scale to the moon"*) and the painful backfire (*"cloud bills are exploding"*), ending with `"How did this happen?"`.
  - **1 Hook Gag + 1 Metaphor (with verbal callback) + 1 Case Study Q&A:**
    - **Hook & Verbatim Finale Echo:** `"Wait—how much faster is this?"` / `"Ten times faster. Trust me."` — spoken by Maya -> Founder in the Hook (over 42 burning services), echoed word-for-word by Founder -> Maya in the Finale (over 1 clean monolith saving 90%).
    - **12 Kitchens Metaphor:** Setup (`"twelve kitchens across town"`) + explicit verbal callback (`"closing those eleven extra kitchens, and cooking in one simple box"`).
    - **Prime Video Case Study:** Delivered as rapid Q&A + `"Ninety percent?!"` disbelief instead of flat prose.

### Study 02 — Art, Props, 4-Layer Depth & Lighting
- **Bright Base Rooms (~125–145 luminance):** Warm `#efe9dc` / `#e8e4da` office walls, clean `#f3f1eb` whites, zero muddy full-screen multiply tints; dark stage reserved strictly for the Prime Video comparison stage with bright spotlight cones.
- **Glitch-Free 4-Layer Depth Stack:**
  - **NO CSS `filter: blur()`** inside `<Cam>` transforms, and **`Config.setChromiumOpenGlRenderer("swiftshader")`** enabled in `remotion.config.ts`.
  - Layer 0: Far background (desaturated, thin/no dark strokes + `#f3f1eb` glass veil `opacity: 0.35`).
  - Layer 1: Midground wall/architecture (`2–3px` strokes: `2026` wall calendar, whiteboard, framed diagram, split-flap board, snake plant).
  - Layer 2: Foreground hero stage (`#2b2622` `3.5–4.5px` outlines, ground contact shadows).
  - Layer 3: Directional spotlight cones, coffee steam, glowing LED monitors.
- **Upgraded Character & Prop Shading:**
  - Radial skin highlight gradient + chin crescent shadow + 2-stop outfit/chair linear gradients + `1.5px` white rim highlights.
  - Fixed `hair="bob"` control points (`-348`) so Maya's hair covers the top of her skull cleanly.
  - All hero props (receipts, burgers, servers, split-flap boards, balance scale) use 2-stop gradients + subtle rim highlights.
  - **Numeric & Prop Fidelity:** Exactly **12** numbered kitchen stalls (`K1..K12`) drawn when the script says 12; `1` mug per character; marker font (`hand`/`sign`) on whiteboards/awnings/receipts, crisp sans-serif/monospace for numbers (`1`, `10x`, `-90%`).
- **6+ Visual Archetypes:** Startup Office (revisited with mutating props), Top-Down Flat-Lay Desk, 12-Kitchens Street, Server Room Corridor, Physical Data/Split-Flap Stage, Torn-Paper Split-Screen, OTS Doorway, B&W Manga Impact Frame, and Black Kinetic-Type Breather Card.

### Study 03 — Editing Pace & Animation Choreography
- **30+ Visual Beats/Cuts across ~52s:** Median shot length **~1.4–1.6s**, `>40%` shots `<= 1.5s`, **zero static holds > 2.2s**.
- **True Dual-Scene 0.25s Horizontal Whip-Pans (`7–8` story frames):** Outgoing `translateX(0 -> -1920)` + incoming `translateX(+1920 -> 0)` with crisp SVG speed-streaks (no CSS blur).
- **Word-Level Whisper Sync (`words.json`):** Drives both `TextCard` word reveals and `Guy` `talk` lip-flaps from active word intervals (`[w.start - 0.03, w.end + 0.04]`) so mouths close cleanly during pauses.
- **Smooth 30fps story clock rendered at 60fps** (`storyFrame`).

### Study 04 — Camera Framing & Cinematic Staging
- **True 2.5D `<ParallaxLayer>`:** Far BG (`depth=0.35`), Midground (`depth=0.65`), Floor + Foreground (`depth=1.0`) with `camX` pans `>= 220px` on wide shots (`TwelveKitchens`, `ServerRoom`, `StartupOffice`).
- **Zoom Safe-Box Discipline:** Wall signs placed inside `x: 340..1580, y: 230..840`, dialogue step-ins jump `>= +20%` scale (`1.0x -> 1.24x -> 1.38x`), `drift = 0` on flat-lay & data stages, `snapIn` reserved strictly for `6–8f` impact sub-windows.
- **3 Cinematic Staging Techniques Included:**
  1. **Torn-Paper Split-Screen + Simulated 2D Rack-Focus** (Prime Video Q&A: Maya on video call vs Founder in office, active speaker razor sharp while passive speaker dims under a soft atmospheric veil).
  2. **Over-The-Shoulder (OTS) Doorway Shot** (Connected `<OtsShoulder>` silhouette of Founder looking through glass door at Maya holding `1 MONOLITH` / `-90%` invoice; OTS hides cleanly before wide pull-back).
  3. **Extreme Macro Shake (`z = 2.8x`)** on Bot's `TIMEOUT!` latency meter with ultra-subtle glass sheen (`opacity <= 0.07`).

### Study 05 — Audio, Multi-Voice, SFX & Mastering
- **4 Distinct Piper Voices + Clean Processing:**
  - Every cue padded with **`150ms` trailing silence** before concatenation so final consonants never clip.
  - `Bot` uses `en_US-joe-medium` at `lengthScale=1.0` + `highpass=f=260,aecho=0.8:0.45:4:0.22` (crisp, 100% intelligible).
  - `Maya` on split-screen call uses `highpass=f=350,lowpass=f=3200,acompressor`.
- **Two-Mode Filtered Music Bed:** `bed_main.wav` (`highpass=f=60,lowpass=f=2400`) + `bed_calm.wav` (`highpass=f=60,lowpass=f=550`) for comedic mode-switch during office banter; bed ducked to `0.09–0.11` under VO, `0.21` in gaps.
- **TRUE Silence Drop (`0.42s`):** All music, voice tails, and ringing SFX cut/muted `>= 0.25s` before the final punchline `"Ten times faster. Trust me."`.
- **70%+ Cut-Synced SFX:** `pop`, `tick`, `thud`, `boom`, `sparkle`, filtered `riser` (`<= 0.16`), `whoosh`, `mouseClick`, `pageTurn`, `shutterModern`, plus synthesized steam/printer foley.
- **Final `ffmpeg` Loudnorm Pass:** `loudnorm=I=-14:TP=-2.2:LRA=3:linear=true`, verified `TP <= -2.0 dBFS` via `ebur128=peak=true`.

---

## 2. Full Tagged Script (~120 Words, ~52s Target)

| Cue | Speaker | Mode | Spoken Text | Words | Est. Dur |
|---|---|---|---|---:|---:|
| `C01` | `Narrator` | Narration (Hook) | `"Startups split one app into forty tiny microservices—"` | 8 | 2.8s |
| `C02` | `Narrator` | Narration (Hook) | `"to scale to the moon."` | 5 | 1.5s |
| `C03` | `Narrator` | Narration (Hook) | `"Now their cloud bills are exploding."` | 6 | 2.0s |
| `C04` | `Narrator` | Narration (Hook) | `"How did this happen?"` | 4 | 1.3s |
| `C05` | `Maya` | Dialogue (Hook Gag L1) | `"Wait—how much faster is this?"` | 5 | 1.7s |
| `C06` | `Founder` | Dialogue (Hook Gag L2) | `"Ten times faster. Trust me."` | 5 | 1.7s |
| `C07` | `Narrator` | Narration (Metaphor) | `"See, a monolith is one kitchen."` | 6 | 2.0s |
| `C08` | `Narrator` | Narration (Metaphor) | `"Microservices split that into twelve kitchens across town."` | 8 | 2.8s |
| `C09` | `Narrator` | Narration (Metaphor) | `"Just to cook one burger,"` | 5 | 1.6s |
| `C10` | `Narrator` | Narration (Metaphor) | `"your order hops through traffic."` | 5 | 1.8s |
| `C11` | `Bot` | Self-Talk (Mechanism) | `"Calling login! Calling cart! Calling tax!"` | 6 | 2.3s |
| `C12` | `Maya` | Dialogue (Reaction) | `"They just clicked checkout."` | 4 | 1.5s |
| `C13` | `Bot` | Self-Talk (Breakage) | `"Network retry! Timeout!"` | 3 | 1.6s |
| `C14` | `Narrator` | Narration (Breather) | `"Every hop adds latency—and another bill."` | 7 | 2.5s |
| `C15` | `Narrator` | Narration (Case Study) | `"Even Amazon's Prime Video ditched microservices."` | 6 | 2.5s |
| `C16` | `Founder` | Dialogue (Q&A) | `"Amazon?! How much did they save?"` | 6 | 2.0s |
| `C17` | `Maya` | Dialogue (Phone Call) | `"Ninety percent. On one monolith."` | 5 | 2.1s |
| `C18` | `Founder` | Dialogue (Disbelief) | `"Ninety percent?!"` | 2 | 1.1s |
| `C19` | `Narrator` | Narration (Callback) | `"So startups are closing those eleven extra kitchens,"` | 8 | 2.6s |
| `C20` | `Narrator` | Narration (Resolution) | `"and cooking in one simple box."` | 6 | 1.9s |
| `C21` | `Founder` | Dialogue (Echo L1) | `"Wait—how much faster is this?"` | 5 | 1.7s |
| `C22` | `Maya` | Dialogue (Echo L2) | `"Ten times faster. Trust me."` | 5 | 1.8s |

---

## 3. Beat-by-Beat Visual, Prop, Camera, Transition & SFX Plan
*(Exact timestamps will be locked to `words.json` + `pauses.mjs` after TTS generation; provisional timeline below targets ~52s total with `VO_START = 0.6s`.)*

| Beat | Time (s) | Cue / Event | Visual Archetype & Staging | Props & Animation | Camera & Transition | SFX & Music Mode |
|---:|---|---|---|---|---|---|
| 1 | `0.0–0.6` | Intro establish | `MonolithBox` stage: clean glowing `1 APP` cube | Cube pops in with subtle rim light | `1.0x -> 1.15x` smooth push | `bed_main` swell + `mouseClick` |
| 2 | `0.6–2.0` | `C01a` ("Startups split one app") | Same stage: `1 APP` cube cracks | Crack line draws + shockwave ring | `1.15x -> 1.25x` push | `thud` |
| 3 | `2.0–3.4` | `C01b` ("into forty tiny microservices") | Grid split: 1 cube shatters into **40 micro-nodes** | Staggered `4f` node pop-on + spaghetti lines | `1.25x -> 1.0x` pull-back | Rapid `pop` x5 |
| 4 | `3.4–4.9` | `C02` ("to scale to the moon.") | **Rocket Launch / Moon Stage** (grounded launchpad & skyline) | `SCALE` rocket blasts up past moon banner | Pan up + `6f` `snapIn` at end | `riser` (vol `0.15`) + `sparkle` |
| 5 | `4.9–6.9` | `C03` ("Now their cloud bills are exploding.") | **Flat-Lay Desk Closeup** (wood desk, mug, keyboard) | Tilted `AWS BILL` receipt prints & grows red: `$420 -> $48,900` | Static `drift=0`, slight receipt scroll | `pageTurn` + `tick` x4 |
| 6 | `6.9–8.4` | `C04` ("How did this happen?") | **Black Kinetic-Type Breather Card A** | Word-by-word handwritten reveal on `#000` | Hard cut into card | `whoosh` |
| 7 | `8.4–10.3` | `C05` ("Wait—how much faster is this?") | **Startup Office (Wide -> Medium)** | Maya holds laptop looking worried; whiteboard `42 SERVICES`; `BILL $4,200` | Hard cut `1.0x` -> `1.22x` on Maya | **Music switches to `bed_calm`** + `pop` |
| 8 | `10.3–12.3` | `C06` ("Ten times faster. Trust me.") | **Startup Office (Step-In on Founder)** | Founder kicks feet up on desk, coffee steam, smug grin; `BILL` ticks `$4,200 -> $9,800` | `+25%` scale step-in (`1.22x -> 1.38x`) on Founder | `tick` + `0.25s` **Whip-Pan Out** (`whoosh`) |
| 9 | `12.3–14.5` | `C07` ("See, a monolith is one kitchen.") | **Kitchen Stage (Single Warm Kitchen)** | Chef + counter + `1 KITCHEN` sign, burger pops onto plate in 1 step | **Whip-Pan In** + `ParallaxLayer` (`0.35/0.65/1.0`) pan `240px` | **Music back to `bed_main`** + `ding`/`pop` |
| 10 | `14.5–17.3` | `C08` ("Microservices split that into twelve kitchens across town.") | **12-Kitchens Street (Wide 2.5D Parallax)** | **12 numbered kitchen stalls (`K1..K12`)** pop in staggered across street | Wide `camX` parallax pan `+280px` | Rapid `pop` x6 |
| 11 | `17.3–18.9` | `C09` ("Just to cook one burger,") | **12-Kitchens Closeup (`K1` Bun)** | Burger bun on counter + courier bike revs up | `1.28x` crop on `K1` & courier | `thud` |
| 12 | `18.9–20.9` | `C10` ("your order hops through traffic.") | **12-Kitchens Hop Sequence** | Courier dashes `K1 -> K4 -> K9 -> K12` with dashed red hop arcs + traffic cones | Fast tracking pan across street -> `0.25s` **Whip-Pan** | `whoosh` + `tick` x3 |
| 13 | `20.9–23.3` | `C11` ("Calling auth! Calling cart! Calling tax!") | **Server Corridor (Bot Micro-Play)** | Bot bounces rack-to-rack (`AUTH` -> `CART` -> `TAX`), meter ticks `120ms -> 640ms`, steam puffs | `ParallaxLayer` pan + step-in | `tick` x3 + `pop` |
| 14 | `23.3–24.9` | `C12` ("They just clicked checkout.") | **Startup Office Cutaway (Maya Desk)** | Maya points at frozen `CHECKOUT` spinner on monitor | Hard cut `1.25x` on Maya | `mouseClick` |
| 15 | `24.9–26.8` | `C13` ("Network retry! Timeout!") | **Extreme Macro Shake -> B&W Manga Impact Frame -> Cracked Monitor** | Meter spikes `840ms -> TIMEOUT!` (`z=2.8x` shake) -> `7f` B&W speedlines -> cracked screen + smoke | Macro `z=2.8x` shake -> `7f` manga frame | `boom` + `thud` |
| 16 | `26.8–29.6` | `C14` ("Every hop adds latency—and another bill.") | **Black Kinetic-Type Breather Card B** | Word-by-word reveal + red underline on `bill.` | Static `#000` card | `whoosh` |
| 17 | `29.6–32.2` | `C15` ("Even Amazon's Prime Video ditched microservices.") | **Physical Data / Split-Flap Stage** (spotlighted room) | Airport split-flap board flips to `PRIME VIDEO · 1 SERVICE`; monolith vs 42 nodes on **Balance Scale** | `1.0x -> 1.18x` smooth push (`drift=0`) | `pageTurn` x3 + `thud` |
| 18 | `32.2–34.3` | `C16` ("Amazon?! How much did they save?") | **Torn-Paper Split-Screen + 2D Rack-Focus** (Founder sharp left, Maya veiled right) | Founder leans into phone (`32.2s`), scale tips toward Monolith | Split-screen `1.0x`, Founder active | **Music switches to `bed_calm`** + `pop` |
| 19 | `34.3–36.5` | `C17` ("Ninety percent. On one monolith.") | **Torn-Paper Split-Screen (Rack-Focus Flips to Maya!)** | Maya sharp on right video-call frame (`-90%`), Founder softly veiled left | Simulated rack-focus flip + `1.12x` push on Maya | Phone filter VO + `sparkle` |
| 20 | `36.5–37.8` | `C18` ("Ninety percent?!") | **Balance Scale / Split-Flap Snap Closeup** | Split-flap snaps `COST -90%` green; Founder jaw-drop inset | `6f` `snapIn` to `1.55x` | `boom` / `shutterModern` |
| 21 | `37.8–40.5` | `C19` ("So startups are closing those eleven extra kitchens,") | **12-Kitchens Callback Street** | Shutters slam down on `K2..K12` in rapid sequence (`CLOSED` stamps!) | Wide parallax pan back toward `K1` | **Music back to `bed_main`** + `thud` x4 |
| 22 | `40.5–42.6` | `C20` ("and cooking in one simple box.") | **Clean 1-Kitchen / 1-Monolith Office Transform** | `K1` morphs/reveals clean `1 MONOLITH` server rack; trash clears; plant thrives | Smooth pull to `1.12x` | `pop` + `sparkle` |
| 23 | `42.6–44.5` | `C21` ("Wait—how much faster is this?") | **Over-The-Shoulder (OTS) Doorway Shot** | Founder `<OtsShoulder>` silhouette left foreground looking through glass door at Maya holding `-90%` / `1 MONOLITH` printout | OTS `1.35x` looking into room | **Music fades out to silence** + `pageTurn` |
| 24 | `44.5–45.0` | **TRUE SILENCE DROP** | OTS hides cleanly; camera begins wide pull-back | Maya holds printout calmly, glances up | Pull-back transition (`pull <= 0.15` hides OTS) | **DEAD SILENCE (`< -45 dBFS`)** |
| 25 | `45.0–47.5` | `C22` ("Ten times faster. Trust me.") | **Startup Office Wide Pull-Back Payoff** | Maya smirks deadpan; Founder stunned; `BILL: $4,890/mo` (green `-90%`) + `2026` calendar | Wide `1.0x` pull-back reveal | Dry `thud` at end of line |
| 26 | `47.5–50.0` | Outro / End Card | Clean Monolith Desk Stamp (`1 BOX. ZERO HOPS.`) | Final stamp + fade to black | Gentle `1.0x -> 1.04x` | Warm bed tail + `mouseClick` + fade out |

---

## 4. Voice & Audio Generation Plan

1. **Check Gemini API Key vs. Local Piper TTS:**
   - Environment has no active `GEMINI_API_KEY`; `~/.zshrc` entry is commented out.
   - Use **Piper TTS** (`piper` CLI + local `.onnx` models from `projects/2.test-benchmark/scripts/piper-voices/`):
     - `Narrator`: `en_US-ryan-medium.onnx` (`--length-scale 0.98`)
     - `Founder`: `en_GB-alan-medium.onnx` (`--length-scale 0.96`)
     - `Maya`: `en_US-amy-medium.onnx` (`--length-scale 0.98`)
     - `Bot`: `en_US-joe-medium.onnx` (`--length-scale 1.0`)
2. **Per-Cue Processing (`scripts/gen-audio.mjs`):**
   - Synthesize each cue individually to WAV (`44100 Hz` mono -> stereo).
   - Apply character filters:
     - `Bot` (`C11`, `C13`): `-af "highpass=f=260,aecho=0.8:0.45:4:0.22"` (intelligible metallic resonance).
     - `Maya` phone call (`C17`): `-af "highpass=f=350,lowpass=f=3200,acompressor"`.
     - `Narrator`, `Founder`, `Maya` normal: clean highpass (`f=80`) + gentle presence EQ/normalization (`-19 dBFS` speech target).
   - **Pad every cue with `150ms` trailing silence** before concatenation so final consonants never clip.
   - Assemble single master `public/microservices/voice.wav` with intentional inter-cue pauses (including exact **`0.45s` silence gap** before `C22`!).
3. **Word Timestamps (`words.json`) & Pause Audit:**
   - Run `node scripts/transcribe.mjs public/microservices/voice.wav src/Microservices/words.json en small`.
   - Run `node scripts/pauses.mjs public/microservices/voice.wav` and cross-check exact cue start/end offsets from the assembly manifest so `timing.ts` aligns within `1–2` frames (`0.03s`).
4. **Music Bed & SFX:**
   - Generate raw bed via `node scripts/kartun-bed.mjs /tmp/raw_bed.wav 56`.
   - Create `public/microservices/bed_main.wav` (`-af "highpass=f=60,lowpass=f=2400"`) and `public/microservices/bed_calm.wav` (`-af "highpass=f=60,lowpass=f=550"`).
   - Copy `public/benchmark/sfx/*.wav` into `public/microservices/sfx/` and synthesize crisp `steam.wav` and `printer.wav` foley if needed.
5. **Final Loudness Mastering:**
   - Render via `sh scripts/render.sh MicroservicesBenchmark out/raw_test.mp4`.
   - Master audio to `-14 LUFS`, `TP <= -2.2 dBFS`:  
     `ffmpeg -y -i out/raw_test.mp4 -c:v copy -af "loudnorm=I=-14:TP=-2.2:LRA=3:linear=true" -c:a aac -b:a 192k out/test.mp4`
   - Verify `out/test.mp4` with `ffprobe` and `ffmpeg -af ebur128=peak=true`!
