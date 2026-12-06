# Independent QA Critique: `2.test-benchmark-v2` (`out/test.mp4`)

**Target Video:** [out/test.mp4](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/out/test.mp4) (`1920×1080`, `60 fps`, `3,500` frames, `58.33s` video / `58.40s` audio container)  
**Grading Rubric:** The 5 Paper Billions study notes ([01-script-pattern-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md) through [05-audio-sound-design-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md))  
**Evidence Inspected:** [PLAN.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/PLAN.md), [cues.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/public/microservices/cues.json), [telemetry.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/telemetry.json), 2fps filmstrips ([strip_part1.jpg](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/strip_part1.jpg), [strip_part2.jpg](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/strip_part2.jpg)), 6–10fps targeted micro-strips & glitch frame pulls, full audio listening ([audio_part1.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/audio_part1.mp3), [audio_part2.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/audio_part2.mp3), [audio_part3.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/audio_part3.mp3)), spectrograms ([spec_part1.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/spec_part1.png), [spec_part2.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/spec_part2.png), [spec_part3.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/spec_part3.png)), `ffmpeg` EBU R128 / silence telemetry, and source code under [src/Microservices/](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/Microservices.tsx).

---

## Executive Scorecard

| Pillar | Verdict | Score | Core Summary |
|---|---|---:|---|
| **#1 Script Pattern & Dialogue** | **PARTIAL** | **6.5 / 10** | Hits 60/40 ratio, `<= 8w` beats, and 10s breathing rule, but drops the verbal metaphor callback and weakens the hook-to-finale echo. |
| **#2 Art & Prop Style** | **PARTIAL** | **5.5 / 10** | Bright lighting (`146.2` lum) & strong `StartupOffice` stack, but **rendered tiled mosaic glitches survived** (`1963`, `2008–2010`) and zoom crops slice wall headers. |
| **#3 Editing Pace & Animation** | **FAIL** | **4.5 / 10** | `2.25s` median shot / `2.20s` median beat / only `10.0%` shots `<= 1.5s` (vs. `42.9%` ref); `ScaleStageScene` holds `4.78s` on one shot; `words.json` missing. |
| **#4 Camera & Framing** | **PARTIAL** | **6.0 / 10** | True 3-plane parallax in `KitchenRelayScene`, `3.4x` macro shake, and crisp `snapIn`s, but zero parallax in other sets, margin clipping on zooms, and no OTS/rack-focus/split-screen. |
| **#5 Audio & Sound Design** | **PARTIAL** | **5.5 / 10** | Broadcast `-14.6 LUFS` and `90.5%` cut-synced SFX, but **Bot `"Timeout!"` is unintelligible**, **final silence drop fails** (`ding` rings through), and zero music mode-switch. |
| **Overall** | **PARTIAL** | **5.5 / 10** | Solid structural foundation over Project 1, but still far short of Paper Billions in cut density, compositor cleanliness, prop craft, and audio payoff. |

---

## Pillar #1: Script Pattern & Dialogue vs. Narration — **PARTIAL (6.5 / 10)**

### Objective Evidence
- **Mode Split ([cues.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/public/microservices/cues.json)):** 21 cues, 120 words total (`72` Narration = `60.0%`, `48` Dialogue/Self-Talk = `40.0%`), matching the 60/40 target in [01-script-pattern-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md) §1 & §4.A.
- **Line & Breathing Rhythm:** Every cue is `3–8` words (max 8 words in `c01`, `c06`, `c10`, `c12`, `c16`), and the longest uninterrupted narration stretches are `c06–c08` (`14.335s–22.462s` = `8.13s`) and `c16–c18` (`40.825s–48.412s` = `7.59s`), obeying the **10-Second Breathing Rule**.
- **Speaking Rate:** `120` words across `56.14s` voice track (`~128.2 WPM` overall including pauses; `~153.6 WPM` across active speech), steady with zero rushed `230+ WPM` sprints.
- **Trigger Patterns Used:** Doubt/Reality-Check (`c03–c05`), Self-Talk Micro-Play (`c09–c11`), Everyday Analogy (`c06–c08`), and Audience-Disbelief Stat Reaction (`c15`: `"Wait—ninety percent?!"`).
- **1-to-1 Role-to-Voice Mapping:** 4 distinct IDs (`NARRATOR`, `FOUNDER`, `MAYA`, `BOT`) mapped to 4 distinct voice models.

### Specific Shortfalls vs. Paper Billions
1. **No Verbal Callback to the Central Metaphor (`01` §3.4 & §4.D):**  
   `c06–c07` introduces the 12-kitchen burger metaphor (`15.1s–20.4s` video time). While [InMemoryScene](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/scenesB.tsx#L140-L168) visually brings back a burger counter (`41.47s–44.67s`), the script (`c16`: *"No network hops. Just function calls in memory."*) **never verbally pays off the burger/kitchen joke**, and `c19–c21` switches to *"checkout"* / *"One deploy."* In Paper Billions, the buffet metaphor returns verbally (`"Plate forty-one? / Weekly limit. See you Monday."`).
2. **Weak Hook-to-Finale Callback (`01` §3.6 & §4.B.5):**  
   The hook (`c03–c05`: `"How's the one-button login update?" / "Waiting on twelve teams. And four queues." / "Great! We're scale-ready."`) is replaced at the finale (`c19–c21`) by `"How's the new checkout?" / "Shipped before lunch. One deploy." / "Huh. Basically magic."`. Because `"Huh. Basically magic."` does not echo any phrase from `c01–c05` (unlike Paper Billions' exact ironic repetition of `"Basically nothing. Sir. It's software."`), the full-circle irony lands weakly.
3. **Cold Open Lacks Contrast Hook Question (`01` §4.B.1):**  
   `c01–c02` (`0.8s–6.2s` video time) states a setup (`"Startups split simple apps into dozens of microservices. Because Big Tech made it look free."`) without contrasting the bill/pain or posing a central *"How did this backfire?"* question before cutting into the office scene at `6.63s`.
4. **Prime Video Case Study Is Pure Narrator Prose (`01` §3.5):**  
   `c12–c14` reads as three consecutive narrator statements (`"Amazon Prime Video moved one key service back. Back into a single monolith. Their cloud bill dropped ninety percent."`) rather than converting the real-world source into a punchy paraphrased Q&A exchange.
5. **Root Cause:** **Builder script choices** (not missing study-note guidance—[01-script-pattern-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md) §4.D explicitly required a verbal metaphor callback and §4.B.5 required repeating the hook line).

---

## Pillar #2: Art & Prop Style — **PARTIAL (5.5 / 10)**

### Objective Evidence
- **Telemetry ([telemetry.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/telemetry.json) vs. [02-art-prop-style-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md) §1):**
  - Avg Perceived Luminance: **`146.2 / 255`** (Paper Billions `125.5 / 255`, huge gain over Project 1's `45.6 / 255`).
  - Dark Frames (`Lum < 75`): **`23.9%`** (Paper Billions `18.6%`).
  - Avg Saturation: **`22.0%`** (Paper Billions `32.8%` — slightly washed/muted overall, though red/green/yellow accents still separate cleanly).
- **Character & Office Upgrade:** [guy.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/guy.tsx) fixes `hair="bob"` (`-348` control points cover Maya's crown cleanly), adds radial head shading, chin crescent shadow, outfit rim highlights, and `stressed` eyebags. [StartupOffice](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/sets.tsx#L8-L237) renders a genuine 4-layer depth stack (`0.35 / 0.65 / 1.0` + frosted glass veil + ground contact shadows + mutating whiteboard/calendar/trash props).

### Specific Shortfalls vs. Paper Billions
1. **CRITICAL — Rendered Compositor Mosaic Glitches Survived Into `out/test.mp4`:**  
   Despite omitting CSS `filter: blur()`, `PrimeCaseScene` still triggered Chromium/Skia multi-tile mosaic corruption in the final MP4! Verified by direct frame extraction on [out/test.mp4](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/out/test.mp4):
   - **Frame `1963` (`32.72s`)** and **Frames `2008–2010` (`33.47s–33.50s`)** fracture `VIDEO MONITORING ARCHITECTURE` and the red `S3 STEP` / `LAMBDA` blocks into a corrupted 2×3 / 3×3 tiled mosaic! (Meanwhile, `1690–1698` at `28.17s–28.30s` in [telemetry.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/telemetry.json) are intentional 2-frame `ImpactSpeedlines` jitter, and `1718` at `28.63s` is `BotMacroScene` shake—both clean.)
2. **CRITICAL — Zoom-Safe Margin Clipping (`02` §6 Violation):**  
   [02-art-prop-style-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md) §6 explicitly requires keeping wall signs/titles inside zoom-safe margins so labels never clip. Because office step-ins zoom to **`1.58x–1.68x`**, wall props get sliced off across **4 scenes**:
   - `8.8s–12.5s` ([strip_part1.jpg](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/strip_part1.jpg) `9.0s–12.0s`): `47 MICROSERVICES` touches the top edge and `SCALE-READY` is half cropped on the right.
   - `12.6s–14.5s` (`OfficeFounderScene`): `47 MICROSERVICES` is sliced to `...OSERVICES` on the left edge.
   - `39.8s–41.4s` ([strip_part2.jpg](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/strip_part2.jpg) `40.0s–41.0s`, `FounderShockScene`): `PRIME VIDEO: -90%` is sliced horizontally in half at the top border!
   - `51.2s–54.6s` (`OfficeCallbackScene` Maya close-up): `1 MODULAR MONOLITH` clips at the right edge (`1 MODULAR MONOLIT`) and the `1 DEPLOY` tag overlaps `SHIPPED BEFORE LUNCH`.
3. **Flat, Bare Secondary Sets & Repetitive `StudioStage` (`02` §2 & §5):**  
   - `MirageScene` (`4.1s–6.6s`), `PrimeCaseScene` (`32.4s–35.6s`), `BillDropScene` (`37.6s–39.8s`), and `ScaleStageScene` (`44.7s–49.4s`) all reuse the **exact same bare `#1e293b` grid floor/backdrop** ([sets.tsx:463–485](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/sets.tsx#L463-L485)), lacking the bookshelves, warm studio panels, or grounded props seen in Paper Billions' studio shots.
   - `ServerRoom` (`23.5s–32.3s`) has no far-background layer or depth separation—just 4 flat racks on `#e2e5ea`.
   - Map / Location Cutaway archetype (`02` §5.5) is missing.
4. **Missing Prop Gradients, Rim Highlights, & Plan Fidelity (`02` §3 & §4):**  
   - [props.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/props.tsx) contains **zero `<linearGradient>` definitions**—`CheeseCourier`, `Burger`, `SplitFlapBoard`, `BalanceScale`, and `JsonPacket` are flat solid fills without Paper Billions' 2–3 stop gradients or rim highlights.
   - **Plan vs. Render mismatches:** [PLAN.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/PLAN.md) promised `12` kitchen stalls (`K1..K12`), but [KitchenStage](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/sets.tsx#L333) draws only `KITCHEN 1..10`; `PLAN.md` promised a *"towering $48,000 receipt shrinking down"*, but `BillDropScene` draws a plain horizontal progress bar (`$48,000 / MO` -> `$4,800 / MO`).
   - **Visual overlap in `FounderShockScene` (`40.0s–41.0s`):** A yellow mug sits on Founder's desk *and* a second yellow mug appears in his raised hand (`scenesB.tsx:124`), right beside the `-90%?!!` tag.
   - **Typography:** Almost every in-world prop uses `Inter` (`uiFont`) instead of casual marker (`CaveatBrush`/`Kalam`), making graphics feel closer to UI cards than Paper Billions' hand-drawn marker aesthetic.
5. **Root Cause:** Mostly **builder execution/QA gaps** (left `1963`/`2008–2010` mosaic glitches in final render; zoomed past `1.5x` without adjusting margins; skipped prop gradients). However, [02-art-prop-style-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md) only warned that `filter: blur()` causes Chromium Skia 3×3 mosaic glitches—it did not warn that nested SVG `<g>` `scale`+`opacity` + `<radialGradient>` inside a CSS-transformed `<Cam>` can also trigger Skia tile corruption.

---

## Pillar #3: Editing Pace, VO-to-Visual Mapping & Animation Choreography — **FAIL (4.5 / 10)**

### Objective Evidence
- **Telemetry ([telemetry.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/telemetry.json) vs. [03-editing-pace-animation-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/03-editing-pace-animation-study.md) §1):**
  - **Hard Cuts:** `21` cuts in `58.33s` → **median shot length `2.25s`, mean `2.53s`** (Paper Billions overall: `1.73s` median / `2.14s` mean; Hook: `1.33s` per cut).
  - **Short Shots (`<= 1.5s`):** Only **`10.0%`** vs. Paper Billions **`42.9%`** (a **4.3× shortfall**!).
  - **Visual Beats:** `22` beats in `58.33s` → **median `2.20s`, mean `2.56s`** (`5.45` words per beat) vs. Paper Billions **median `1.23s`, mean `1.55s`** (`3.3–4.1` words per beat), and far slower than [PLAN.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/PLAN.md)'s target of `~36` beats (`~1.4s` median).
  - **Static Frames (`60 fps`):** `20.3%` static (`79.7%` motion coverage) vs. Paper Billions `17.3%` static (`82.7%` motion coverage).
- **Transitions Verified Clean:** All 4 `7` story-frame (`0.23s`) dual-scene whip-pans (`14.7s`, `23.5s`, `32.3s`, `49.4s`) and the `TIMEOUT!` `ImpactSpeedlines` (`28.12s–28.35s`) render cleanly in 10fps strips.

### Specific Shortfalls vs. Paper Billions
1. **Severe Violation of `MAX_HOLD_FRAMES = 45` (`1.5s`) & Clause-by-Clause Cutting (`03` §2 & §4):**  
   Multiple scenes sit far too long without a cut, crop, or new pop-on:
   - **`ScaleStageScene` (`44.67s–49.45s`):** Holds **`4.78 seconds`** on one single balance scale shot ([strip_part2.jpg](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/strip_part2.jpg) `44.5s–49.0s`, 10 consecutive 2fps frames with only one tilt at `47.65s`).
   - **`OfficeFinaleScene` (`54.67s–58.33s`):** Holds **`3.66 seconds`**.
   - **`KitchenRelayScene` (`14.75s–18.27s`):** Holds **`3.52 seconds`** on one wide view while a single box slides across (`c06` 8 words got zero clause cuts).
   - **`PrimeCaseScene` (`32.35s–35.63s`):** Holds **`3.28 seconds`** (`33.5s–35.3s` is nearly frozen on `SINGLE MONOLITH`).
   - **`BlueprintScene` (`0.00s–4.13s`):** Holds **`4.13 seconds`** on one framing; after `NOTIFY` pops around `2.5s`, the screen stagnates for `~1.3s` until the `3.8s` snap-in.
2. **Missing `words.json` Transcription & Uncalibrated `TextCard` (`35.63s–37.63s`):**  
   [PLAN.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/PLAN.md) specified running `transcribe.mjs` to generate `public/microservices/words.json`, and [timing.ts](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/timing.ts#L75-L82) left `CARD_MONOLITH` marked *"refined after whisper words.json completes"*. `words.json` does not exist; as a result, `"Back into a single monolith."` finishes its visual word reveal ahead of the voiceover (`36.0s–37.0s`).
3. **Speech-Gated Lip-Sync Flaps Across Mid-Cue Silences (`03` §4):**  
   `isCueSpeaking(f, speaker)` marks the entire `startSec..endSec` cue span active (`endSec = durSec - 0.14` heuristic). Because multi-sentence cues like `c04` (`"Waiting on twelve teams. And four queues."`, `3.46s`) and `c10` (`"Calling Auth. Pinging Billing. Timeout! Retrying all twelve."`, `3.64s`) contain internal pauses, characters' mouths keep flapping across silent pauses, and during `BotMacroScene` (`28.35s–30.22s`) the Bot's head is cropped off-screen above frame while speaking.
4. **Missing Planned Animation Beat:** `PLAN.md` promised a `0.2s` speedline burst behind Founder's head in `FounderShockScene` (`39.8s–41.5s`), which was omitted in [scenesB.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/scenesB.tsx#L101-L137).
5. **Root Cause:** **Builder execution gap.** Study Note #3 explicitly provided the `1.23s` beat interval, `42.9%` `<= 1.5s` shot share, and `MAX_HOLD_FRAMES = 45` rule.

---

## Pillar #4: Camera & Framing — **PARTIAL (6.0 / 10)**

### Objective Evidence
- **2.5D Parallax (`KitchenRelayScene`, `14.75s–18.27s`):** Passes `panX: -150 -> +150` (`300px` total sweep) across `0.35 / 0.65 / 1.0` `ParallaxLayer` depths ([scenesA.tsx:197-214](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/scenesA.tsx#L197-L214)), visibly separating wall menus, kitchen stalls, and foreground counter.
- **Extreme Macro + Shake (`BotMacroScene`, `28.35s–30.22s`):** Frames Bot chest LED at **`3.4x` zoom** (`>= 2.6–3.0x` target) with **`shake = 14`**, reserved strictly for the crisis beat.
- **6–7 Frame `snapIn` Sub-Windows:** Applied cleanly in `BlueprintScene` (`dur-9`, `7f`, `1.0x -> 1.36x`) and `BillDropScene` (`dur-8`, `6f`, `1.0x -> 1.24x`).
- **Progressive Scale Step-Ins:** Startup Office dialogues step cleanly from Wide (`1.0x`) to Maya/Founder tight (`1.58x–1.68x`) and back (`1.56x -> 1.0x` pull-back in `OfficeFinaleScene`).

### Specific Shortfalls vs. Paper Billions
1. **2.5D Parallax Absent Outside `KitchenRelayScene` (`04` §2.B & §3.1):**  
   `StartupOffice` defines `<ParallaxLayer>` in [sets.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/sets.tsx#L50), **but `panX` is never passed (`panX = 0` in all 5 office scenes)**! `InMemoryScene` passes only `45px` (`20 -> -25`, imperceptible vs. `>= 200–320px` rule), and `ServerRoom` / `StudioStage` have zero parallax layers.
2. **Zoom Step-Ins Break Safe Framing Margins (`04` §2.C + `02` §6):**  
   Because `OfficeMayaScene` (`1.68x`), `OfficeFounderScene` (`1.62x`), `FounderShockScene` (`1.62x`), and `OfficeCallbackScene` (`1.68x`) exceed `1.5x` without raising or lowering wall props, the whiteboard headlines (`47 MICROSERVICES`, `PRIME VIDEO: -90%`, `1 MODULAR MONOLITH`) and `2025` calendar header clip awkwardly across the top/side edges.
3. **Zero Advanced Cinematic Staging (`04` §2.D & §3.4):**  
   Paper Billions' signature 2D camera techniques—**Torn-Paper Split-Screen**, **2-Plane Rack Focus**, and **Over-The-Shoulder (OTS)** framing—are completely absent (`0 / 3`).
4. **`BotMacroScene` Glass Reflection Defect (`04` §2.E):**  
   [scenesA.tsx:358-361](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/scenesA.tsx#L358-L361) places a low-opacity (`0.18`) Maya silhouette directly behind the `RETRY x12 / 1573 ms` text on the black LED screen, which reads visually as a faint gray smudge behind the digits rather than a clear glass reflection.
5. **Constant `Cam` Sinusoidal Drift Everywhere:**  
   Every scene (except `ImpactSpeedlines` and `TextCard`) runs `Math.sin(f/47)*2.5` drift, even static-intended data stages (`BillDropScene`, `PrimeCaseScene`), inflating telemetry motion coverage without true animation.
6. **Root Cause:** **Builder omission / layout oversight** (Study Note #4 explicitly specified `>= 200–320px` parallax across sets and documented OTS/rack-focus/split-screen).

---

## Pillar #5: Audio & Sound Design — **PARTIAL (5.5 / 10)**

### Objective Evidence
- **Mastering Telemetry (`ffmpeg ebur128` on [out/test.mp4](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/out/test.mp4) vs. [05-audio-sound-design-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md) §1):**
  - **Integrated Loudness:** **`-14.6 LUFS`** (Paper Billions `-14.7 LUFS` — excellent match).
  - **Loudness Range (LRA):** **`2.8 LU`** (Paper Billions `2.2 LU` — well controlled).
  - **True Peak:** **`-1.2 dBFS`** (hotter than Paper Billions `-2.5 dBFS` and `PLAN.md` `-2.0 dBFS` target, though unclipped).
- **Cut-Synced SFX Coverage:** `19 / 21` (`90.5%`) hard cuts have a transient within `±150ms` ([telemetry.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/telemetry.json)), beating the `70%+` target.
- **Music Bed Filtering & Ducking:** `bed.wav` was low-passed (`highpass=f=60,lowpass=f=2600`), successfully eliminating the `17 kHz` white-noise shaker click in [kartun-bed.mjs](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/scripts/kartun-bed.mjs) (verified in [spec_part1.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/spec_part1.png)–[spec_part3.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/spec_part3.png)), and ducked to `0.09` under VO / `0.21` in gaps.

### Specific Shortfalls vs. Paper Billions
1. **CRITICAL — Bot Voice Unintelligibility (`"Timeout!"` Garbled at `~28.0s`):**  
   Listening to [audio_part2.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/audio_part2.mp3) (`c10`, `26.33s–29.97s`), Piper `en_US-danny-low` (`lengthScale=0.88`) + `aecho=0.8:0.75:6:0.35,highpass=f=220` renders `"Timeout!"` completely unintelligible—it sounds like **`"panot!"` / `"pannot!"`** (`"Calling Auth. Pinging Billing. Panot! Retrying all twelve."`). Additionally, `BOT` sounds barely robotic—more like a muffled low male voice with short comb echo.
2. **CRITICAL — Hard Silence Drop Before Final Punchline Failed (`05` §2.6 & §4.2):**  
   [Microservices.tsx:125](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/Microservices.tsx#L125) mutes the music bed during `T(53.5)..T(54.05)` (`54.30s–54.85s` video time), **but `silencedetect` at `-45dB` found ZERO silence there** (only `0.248s` at `-35dB` from `54.56s–54.81s`). Why?
   - `c20` (`paddedEndSec = 53.617` = `54.42s` video) overlaps `0.12s` into the window.
   - More importantly, **`ding` SFX ([Microservices.tsx:81](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/src/Microservices/Microservices.tsx#L81)) fires at `T(52.8)` (`53.60s` video) and its bright bell harmonics ring for `> 1.5s` right across `54.30s–55.5s`**, clearly audible in [audio_part3.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/audio_part3.mp3) and visible as horizontal harmonic lines at `13.6s–15.5s` in [spec_part3.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/spec_part3.png)! Thus the dry `-120 dBFS` comedic pause before `"Huh. Basically magic."` never happens.
3. **Zero Comedic Music Mode-Switch (`05` §2.5 & §4.2):**  
   The music bed plays the identical 4-bar Dm–Bb–F–C marimba/pizzicato/pad loop continuously from `0.0s` to `58.3s` with zero stem/percussion changes on dialogue cuts or crisis beats.
4. **Harsh `riser` Broadband Noise Block (`5.5s–6.8s`):**  
   In [spec_part1.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/spec_part1.png), `riser` + `pageTurn` (`5.7s–6.6s`) creates a dense full-spectrum (`0–16.5 kHz`) noise rectangle audible in [audio_part1.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/qa/audio_part1.mp3) right across the end of `c02` / start of `c03`.
5. **Voice Contrast & Emotional Range + Missing Physical Foley (`05` §2 & §3):**  
   - `NARRATOR` (`ryan-medium`) and `FOUNDER` (`joe-medium`) share a fairly similar US male baritone timbre; `MAYA` (`amy-medium`) sounds calm rather than stressed on `"Waiting on twelve teams"` / `"It's one database row!"`; `FOUNDER`'s final `"Huh."` sounds slightly clipped/flat.
   - SFX palette relies almost entirely on abstract UI clicks/pops/ticks/sparkles—missing physical foley (scooter/traffic on `CheeseCourierScene`, kitchen clatter, steam hiss on `ServiceBot` overheat, paper/envelope flutter on `MayaRowScene`).
   - `speech_active_median_dbfs` is `-24.5 dBFS` (vs. `-19.8 dBFS` in Paper Billions), while True Peak hit `-1.2 dBFS` (vs. `-2.0` / `-2.5 dBFS`).
6. **Root Cause:** Mix of **builder bugs** (`ding` ringing over the silence drop; no post-render `loudnorm` two-pass TP cap; skipping physical foley) and **study-note/tooling gaps**: [05-audio-sound-design-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md) §4.1 prescribed `aecho=0.8:0.75:6:0.35` without warning that Piper `danny-low` mispronounces `"Timeout!"`, and [kartun-bed.mjs](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v2/scripts/kartun-bed.mjs) provides only a single monolithic stereo loop without stems for a mode-switch.

---

## Prioritized Fix List for Next Iteration

1. **Eliminate Skia Mosaic Glitches in `PrimeCaseScene` (`1963`, `2008–2010`):** Simplify nested `<g>` transforms/opacities/gradients inside `<Cam>` (or split to flat pre-baked layers / separate `<Stage>`) and verify **0** mosaic frames via post-render `MAD >= 15` inspection.
2. **Double the Visual Beat Rate (`22` → `35–42` beats):** Break `ScaleStageScene` (`4.78s`), `KitchenRelayScene` (`3.52s`), `PrimeCaseScene` (`3.28s`), `OfficeFinaleScene` (`3.66s`), and `BlueprintScene` (`4.13s`) into `1.0–1.5s` clause-synced cuts/crops or `0.25s` staggered prop pops (`<= 1.5s` max hold).
3. **Fix Zoom-Safe Wall Layouts:** Either cap office step-ins at `z <= 1.38x` or move `StartupOffice` whiteboard/calendar down inside `x: 340..1580, y: 230..850` so `47 MICROSERVICES`, `PRIME VIDEO: -90%`, `1 MODULAR MONOLITH`, and `2025` never clip.
4. **Fix Audio Payoff & Bot Clarity:**
   - Replace/re-generate `c10` (`"Timeout!"` → test `"Time out!"` or slower `lengthScale=0.98` / different voice) and listen-verify every word.
   - Kill/shorten `ding` before `T(53.5)` so `54.30s–54.85s` drops to true `-55+ dBFS` silence before `"Huh. Basically magic."`, and run two-pass `loudnorm=I=-14:TP=-2.0:LRA=4`.
   - Generate `words.json` via Whisper so `TextCard` and intra-cue `talk` lip-sync pauses align to actual word boundaries.
5. **Add Verbal Metaphor Callback & OTS/2.5D Polish:** Tie `c16` or `c20` explicitly back to the 12-kitchen burger metaphor, add `panX` motion to `StartupOffice`, add gradients/rims to `props.tsx`, and include at least one OTS or torn-paper split-screen shot.
