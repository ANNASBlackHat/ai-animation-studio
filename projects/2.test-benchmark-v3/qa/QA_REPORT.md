# Independent QA Evaluation Report — `2.test-benchmark-v3`

**Target Video:** [`out/test.mp4`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/out/test.mp4) (`56.00s`, `1920×1080`, `30 fps`, `1,680` frames, AAC `96 kHz` stereo)  
**Plan & Transcript:** [`PLAN.md`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/PLAN.md), [`cues.json`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/cues.json), [`words.json`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/words.json)  
**Rubric:** Reference Studies [`01`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md), [`02`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md), [`03`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/03-editing-pace-animation-study.md), [`04`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/04-camera-framing-study.md), [`05`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md)

---

## Executive Scorecard

| Pillar | Verdict | Score | Summary |
|---|---|---:|---|
| **#1 Script Pattern & Dialogue** | **PASS** | **8.5 / 10** | Hits 60/40 split, 10s breathing rule, verbatim hook echo, and kitchen callback; docked for TTS mispronunciation (`"Time up!"`), flat Q&A disbelief, and an awkward `0.55s` mid-punchline pause in `C22`. |
| **#2 Art & Prop Style** | **PARTIAL** | **7.0 / 10** | Bright rooms, `hair="bob"` fix, radial/gradient shading, and zero glitch mosaics; docked for low saturation (`17.3%`), 5 blank/bare rooms, unreadable `K7..K12` back-row signs, `OtsDoor` mullion slicing `$4,890/mo`, and missing `LowerThirdBadge`/Video-Call frame. |
| **#3 Editing Pace & Animation** | **PARTIAL** | **6.5 / 10** | Strong 84.9% motion coverage and zero Chromium tile glitches, but only `22` hard cuts (`2.47s` median shot, `13/23` shots `> 2.2s` up to `5.60s`), `0.55s` lip-flap over dead silence at `52.88–53.40s`, and 5 unbuilt `PLAN.md` animations. |
| **#4 Camera & Framing** | **PARTIAL** | **6.5 / 10** | Clean torn-paper split-screen, 2D rack focus, OTS silhouette, and `+30%` dialogue step-in; docked for non-macro `BotRetry` (`3.25x` still shows full robot, steam cropped), `0px` office parallax (`camX=0`), `<200px` kitchen pans, and sudden Founder pop-in at `50.87s`. |
| **#5 Audio & Sound Design** | **PARTIAL** | **7.5 / 10** | `-14.8 LUFS` / `-2.0 dBFS` TP, clean filtered two-mode bed (no `17 kHz` click), `77.3%` SFX cut coverage, phone bandpass, and true `-91 dB` silence drop; docked for `0.55s` dead-air hole *inside* `C22`, `"Time up!"` bot garble, and `-24.2 dBFS` speech median vs `-23.6 dB` bed gaps. |
| **Overall** | **PARTIAL** | **7.2 / 10** | Strong architectural foundation that nails loudness, glitch-free rendering, and script structure, but misses Paper Billions' kinetic cut density, scene-level room richness, macro framing, and clean final-line audio cadence. |

---

## Pillar #1 — Script Pattern & Dialogue vs. Narration (`01-script-pattern-study.md`)

**Verdict:** **PASS** · **Score:** **8.5 / 10**

### Concrete Telemetry & Observations
- **Word & Timing Balance ([`cues.json`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/cues.json), [`words.json`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/words.json)):**
  - `22` cues, `122` words (`123` Whisper tokens), `53.76s` voice span (`44.94s` active spoken time).
  - **Active WPM:** **`162.9 WPM`** (`136.2 WPM` including inter-cue pauses) — cleanly inside Study 01's `150–165 WPM` target (`Paper Billions = 160.9 WPM`).
  - **Mode Split:** Narration = `74` words (**60.7%** / `22.61s`), Character Dialogue & Bot Self-Talk = `48` words (**39.3%** / `22.32s`) — matches the `60–65% / 35–40%` target.
  - **10-Second Breathing Rule:** Narration runs (including pauses) are `[7.37s, 8.24s, 5.47s, 4.35s]` (max `8.24s` across `C07–C10`), well under the `10–15s` cap. Dialogue islands run `[5.49s (11w), 7.43s (13w), 6.61s (13w), 5.49s (11w)]`, matching the `4–8s` / `2–4 line` rule.
  - **Beat Length:** Every cue is `2–8` words (median `5.5` words).
- **60s Micro-Episode Rules (Study 01 §4D):**
  - **Cold Open (`0.60–8.07s`):** States both the promise (`C02`: *"to scale to the moon"*) and the backfire (`C03`: *"Now their cloud bills are exploding"*), ending on `C04`: *"How did this happen?"*
  - **Hook & Mandatory Verbatim Finale Echo:** `C05–C06` (`"Wait. How much faster is this?"` / `"Ten times faster. Trust me."`, Maya → Founder) is echoed word-for-word at `C21–C22` (Founder → Maya) with ironic contrast.
  - **Central Metaphor + Verbal Callback:** `C08` (*"twelve kitchens across town"*) is explicitly recalled in `C19–C20` (*"closing those eleven extra kitchens, and cooking in one simple box"*).
  - **Case Study Q&A + Disbelief:** `C15–C18` turns Prime Video into a 4-line Q&A rather than consecutive narrator prose.
  - **1-to-1 Role-to-Voice Mapping:** 4 distinct voices (`narrator`, `founder`, `maya`, `bot`).

### Specific Weaknesses & Root Causes
1. **Flat Q&A disbelief delivery (`C16` at `36.86s`, `C18` at `42.45s`, [`audio_part3.mp3`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/audio_part3.mp3)):** `PLAN.md` specified `"Amazon?! How much did they save?"` and `"Ninety percent?!"`, but `cues.json` softened `C16` to `"Amazon? How much did they save?"` and Piper `alan-medium` delivered both `C16` and `C18` as calm, flat statements (Whisper transcribed `C18` as `"Ninety percent."`). *Root cause: Execution / TTS direction.*
2. **Word mismatch & mispronunciation in Bot lines (`C11` at `23.21s`, `C13` at `28.83s`, [`audio_part2.mp3`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/audio_part2.mp3)):** `C11` was changed from `"Calling auth!"` (`PLAN.md`) to `"Calling login!"` while the on-screen server rack in [`sets.tsx:301`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/sets.tsx#L301) still reads `AUTH`. Worse, in `C13`, Piper `joe-medium` pronounces `"Timeout!"` as **`"Time up!"`** (verified by listening and in [`words.json:353-360`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/words.json#L353-L360)). *Root cause: Execution gap (Study 05 §4.1 explicitly warned against garbled `"Timeout!"`).*
3. **Broken 2-sentence cadence in `C22` (`51.44–54.10s`, [`audio_part3.mp3`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/audio_part3.mp3)):** Period-splitting `"Ten times faster. Trust me."` caused Piper to insert a `0.547s` pause before `"Trust me."` (`52.28–52.83s` in `voice.wav`, `52.88–53.40s` in `out/test.mp4`), breaking the punchline rhythm. *Root cause: Execution / TTS assembly.*

---

## Pillar #2 — Art & Prop Style (`02-art-prop-style-study.md`)

**Verdict:** **PARTIAL** · **Score:** **7.0 / 10**

### Concrete Telemetry & Observations
- **Luminance & Color ([`telemetry.json`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/telemetry.json)):**
  - `avg_luminance_255`: **`158.6`** (bright, clean `#efeae0` / `#ebe6da` interiors, zero muddy full-screen multiply tints; `Paper Billions = 125.5`, target `115–150`).
  - `dark_frames_pct`: **`17.9%`** — nearly identical to Paper Billions' `18.6%` (`RocketMoon`, `CardA`, `CardB`, `PrimeStage`/`PrimeSnap` spotlighted dark auditorium).
  - `avg_saturation_pct`: **`17.3%`** — noticeably lower than Paper Billions' `32.8%`.
- **Upgraded Character & Prop Rendering ([`guy.tsx`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/guy.tsx), [`strip_part1.jpg`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/strip_part1.jpg), [`strip_part2.jpg`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/strip_part2.jpg)):**
  - Maya's `hair="bob"` (`-348` control points) cleanly covers the top of her skull (`still_9.5.png`, `still_49.5.png`). Radial skin highlight, chin crescent shadow, outfit gradients, leather chair seams/sheen, and 2-stop paper/brass gradients all render cleanly.
  - `StartupOffice` successfully implements the 4-layer depth stack (`DEVOPS`/`CLOUD` desaturated silhouettes behind `#f3f1eb` `0.38` glass veil, mutating `NOV 2026` calendar `4 → 5 → 7` red Xs, mutating bill `$4,200 → $9,800 → $24,800 → $4,890`, and overflowing trash `3 → 4 → 5 → 0`).
  - Numeric fidelity: `40` exact `SVC-1..SVC-40` nodes (`2.5–3.5s`) and `12` kitchen stalls (`16.5–22.5s`) match the script counts.

### Specific Weaknesses & Root Causes
1. **Five scenes violate Study 02 §6's grounded-room rule:** Study 02 §6 explicitly forbids leaving shots in *"blank solid/gradient voids"* and demands distinct grounded rooms. Yet `IntroBox` (`0.0–2.47s`), `FortyNodes` (`2.47–3.67s`), `CrackedScreen` (`30.0–30.9s`), and `OneBox` (`46.43–48.43s`) sit against **empty `#ebe6da` walls + a flat floor bar** with zero room architecture (no walls, windows, desks, cables, or shelves). Likewise, `TornPaperSplit` (`36.73–42.33s`) strips both characters down to bare beige/sage walls and identical plain brown boxes—even omitting the *"video-call frame"* promised for Maya in `PLAN.md`. *Root cause: Execution gap.*
2. **`K7..K12` kitchen signs are unreadable (`16.63–22.87s`, `43.77–46.43s`):** Front-row stalls `K1..K6` overlap the lower bodies of back-row stalls `K7..K12` ([`sets.tsx:206-237`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/sets.tsx#L206-L237)), cutting off the left half of every back-row sign so only `...RAP`, `...RAY`, `...DER`, `...PAY`, `...TAX`, `...BAG` are visible. *Root cause: Execution layout bug.*
3. **`OtsDoor` glass door frame slices through the Cloud Bill sign (`48.43–50.78s`):** In [`sets.tsx:128-130`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/sets.tsx#L128-L130), the vertical door mullion (`x=302..328`) renders on top of `MONTHLY CLOUD BILL $4,890/mo` (`x=220..570`) and `DEVOPS`, bisecting `$` from `,890/mo` (`MO | THLY`, `$ | ,890/mo`). *Root cause: Execution Z-order / placement bug.*
4. **Whiteboard text overflow (`48.43–54.37s`):** On the `monolith` whiteboard ([`props.tsx:114`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/props.tsx#L114)), the final `H` of `OUR STACK: ONE MONOLITH` touches/crosses the right brown frame border. *Root cause: Execution typography sizing.*
5. **Weak props & missing Study 02 archetypes:**
   - Maya's handheld laptop at `8.47–11.47s` (`handR` `38×26` grey rectangle) looks like a tiny card/bar of soap.
   - In `BurgerBun` (`19.97–21.37s`), the burger floats on the sidewalk in front of `K1`'s counter rather than resting on the counter.
   - `RocketMoon` (`3.67–5.13s`) has no skyline (`PLAN.md` promised *"grounded launchpad & skyline"*), only 1 flat grey pole and 1 cloud.
   - Zero `LowerThirdBadge` overlays (even when naming Amazon Prime Video), and `WallCalendar` never advances its month (`NOV 2026` throughout).
   - *Root cause: Execution shortcuts.*

---

## Pillar #3 — Editing Pace & Animation Choreography (`03-editing-pace-animation-study.md`)

**Verdict:** **PARTIAL** · **Score:** **6.5 / 10**

### Concrete Telemetry & Observations
- **Macro Pace ([`telemetry.json`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/telemetry.json)):**
  - **Hard Cuts:** **`22` cuts (`23` shots)** across `56.0s` — **misses Study 03 §4's target of `>= 28–34 distinct visual cuts/crops`**.
  - **Shot Length:** Median **`2.47s`**, mean **`2.43s`** — **41% slower than Study 03 §4's `median shot <= 1.75s` rule** (`Paper Billions = 1.73s`).
  - **Short Shots (`<= 1.5s`):** **`28.6%`** (`6/23 = 26.1%` from `cut_times`) — **below Study 03 §4's `>= 35%` floor** (`Paper Billions = 42.9%`).
  - **Long Holds (`> 2.2s`):** Study 03 §4 specifies **`zero holds > 2.2s`**, yet **`13 of 23` shots (56.5%) exceed `2.2s`**:
    - `36.73–42.33s` = **`5.60s`** (`SplitFounder + SplitMaya`)
    - `22.87–26.47s` = **`3.60s`** (`BotCalling`)
    - `50.90–54.37s` = **`3.47s`** (`SilenceDrop + FinalePayoff`)
    - `16.63–19.97s` = **`3.34s`** (`TwelveKitchens`)
    - `8.47–11.47s` = **`3.00s`** (`HookMaya`)
    - `33.77–36.73s` = **`2.96s`** (`PrimeStage`)
    - `30.90–33.77s` = **`2.87s`** (`CardB`)
    - Plus `43.77–46.43s` (`2.66s`), `14.03–16.63s` (`2.60s`), `11.47–14.03s` (`2.56s`), `0.00–2.47s` (`2.47s`), `48.43–50.90s` (`2.47s`), `28.67–30.90s` (`2.23s`).
  - **Visual Beats:** `32` beats (`median 1.53s`, `mean 1.71s`, `~3.8` words/beat) vs Paper Billions' `1.23s` median.
  - **Motion Coverage & Glitches:** `15.1%` static frames (**`84.9%` motion coverage**, beating Paper Billions' `82.7%`). `telemetry.json` flags `glitch_snapbacks_count: 6` at frames `894–899` (`29.80–29.97s`); 30fps inspection confirms this is the intentional `15Hz` alternating ray-angle/scale pulse inside `MangaSpeedlines` (`TIMEOUT!`), **not** Chromium GPU tile corruption.

### Specific Weaknesses & Root Causes
1. **Insufficient clause-by-clause cutting:** Multi-clause beats like `BotCalling` (`3.60s`: `"Calling login! Calling cart! Calling tax!"`) and `SplitFounder + SplitMaya` (`5.60s`) stay on wide single shots instead of cutting/punching in per call or per speaker. *Root cause: Execution / timeline planning.*
2. **Mouth flaps open during `0.55s` of silence (`52.88–53.40s`):** Whisper ([`words.json:603-605`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/words.json#L603-L605)) stretched `"faster,"` to `52.83s` (`53.43s` in video) even though the audio went silent at `52.28s` (`52.88s` in video), so `isSpeaking(f, "maya")` keeps Maya's mouth open across `0.55s` of dead air. *Root cause: Study 03 §4 recommended driving `talk` from Whisper `words.json` without warning to clamp `word.endMs` against actual RMS voice activity.*
3. **`PLAN.md` animations missing in rendered output (violates Study 03 Post-Render Verification):**
   - `IntroBox` → `FortyNodes` (`2.47s`): `PLAN.md` promised *"1 cube shatters into 40 micro-nodes"*; the rendered video hard-cuts to an empty room where 40 boxes pop in row-by-row.
   - `TrafficHop` (`21.37–22.87s`): `PLAN.md` promised *"Courier dashes K1 -> K4 -> K9 -> K12 with dashed red hop arcs + traffic cones"*; the bike simply drives straight left-to-right at `y=965` with zero traffic cones and no stall-to-stall hopping.
   - `PrimeSnap` (`42.33–43.77s`): `PLAN.md` promised *"Split-flap snaps COST -90% green; Founder jaw-drop inset"*; there is no Founder jaw-drop inset and no split-flap flip animation.
   - `OneBox` (`46.43–48.43s`): `PLAN.md` promised *"K1 morphs/reveals clean 1 MONOLITH server rack; trash clears; plant thrives"*; it hard-cuts to a plain beige room with 1 rack, zero morph, zero trash/plant.
   - *Root cause: Execution / incomplete post-render audit.*

---

## Pillar #4 — Camera Movements & Framing (`04-camera-framing-study.md`)

**Verdict:** **PARTIAL** · **Score:** **6.5 / 10**

### Concrete Telemetry & Observations
- **Implemented Strengths:**
  - **Progressive Scale Step-Ins:** `HookMaya` (`1.0x → 1.14x`) → `HookFounder` (`1.48x → 1.54x`, `+30%` scale jump) avoids jump-cuts and keeps the `NOV 2026` calendar + whiteboard uncropped.
  - **2.5D `<ParallaxLayer>`:** Built cleanly across `0.35 / 0.65 / 1.0` depth planes in `OneKitchen` (`240px` pan), `TrafficHop` (`260px` pan), and `BotCalling` (`240px` pan).
  - **Cinematic Staging:** `TornPaperSplit` (`36.73–42.33s`) pairs a jagged paper divider with clean simulated 2D rack-focus (`#f3f1eb` `0 → 0.44` veil over `10f`, zero CSS blur glitches). `OtsDoor` (`48.43–50.78s`) uses a connected `<OtsShoulder>` silhouette with warm rim light and hides OTS (`pull <= 0.15`) before revealing Founder in-room.
  - **Snap-Zooms:** `RocketMoon` (`1.15x → 1.45x` in `7f`) and `PrimeSnap` (`1.32x → 1.56x` in `7f`) apply Study 04's `6–8f` snap-zoom sub-window rule.

### Specific Weaknesses & Root Causes
1. **`BotRetry` is NOT an extreme chest-LED macro (`28.67–29.77s`):** Study 04 §2E & §3.4 require *"Extreme Macro (`z >= 2.6–3.0`) framing just the chest LED"* with a subtle character reflection and vibration. Because `BotSprite` is only `~250px` tall in the 1080p SVG, `z=3.25..3.55` still fits the entire robot from `XX` eyes to wheels plus both adjacent `AUTH`/`CART` server racks (`still_29.0.png`). Worse, `steam` puffs (`sy = -255..`) are cropped off the top edge of the viewport, and the `opacity=0.07` diagonal white bar reads as a flat stripe rather than a reflection. *Root cause: Execution scale miscalculation.*
2. **`StartupOffice` has `0px` parallax motion & `TwelveKitchens` pans `< 200px`:** Study 04 §3.1 explicitly mandates `camX` pans `>= 200–320px` on wide shots (`StartupOffice pan, KitchenStage, ServerRoom`). `StartupOffice` never receives a `camX` prop in any of its 5 appearances (`camX = 0` default), so its 3 parallax layers never move relative to each other! `TwelveKitchens` pans `170px` (`-60 → +110`) and `CloseKitchens` pans `150px` (`110 → -40`), both short of `200px`. *Root cause: Execution omission.*
3. **Abrupt Founder pop-in in `SilenceDrop` (`50.87s`):** `SilenceDrop` lasts only `17f` (`0.56s`), so `pull <= 0.15` expires in `2.5f` (`0.08s`), causing OTS to disappear and Founder to pop instantaneously into his desk chair at `1.21x` zoom without fade or camera reveal. *Root cause: Execution transition pacing.*
4. **Zoom / framing edge collisions:** In `HookFounder` (`11.47–14.03s`), the top-left `CLOUD` sign is clipped mid-word (`UD`). In `OtsDoor` (`48.43–50.78s`), the `1.24–1.28x` framing places the door mullion directly across `MONTHLY CLOUD BILL $4,890/mo`. *Root cause: Execution safe-box placement.*

---

## Pillar #5 — Audio & Sound Design (`05-audio-sound-design-study.md`)

**Verdict:** **PARTIAL** · **Score:** **7.5 / 10**

### Concrete Telemetry & Observations
- **Loudness & Mastering (`ffmpeg ebur128` on `out/test.mp4`):**
  - Integrated Loudness: **`-14.8 LUFS`** (Paper Billions: `-14.7 LUFS`, target `-14 LUFS`).
  - LRA: **`2.3 LU`** (Paper Billions: `2.2 LU`).
  - True Peak: **`-2.0 dBFS`** (Paper Billions: `-2.5 dBFS`, right on `<= -2.0 dBFS` target).
- **Cut-Synced SFX ([`telemetry.json`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/telemetry.json)):**
  - **`17 / 22 (77.3%)`** of hard cuts have an aligned SFX transient (exceeding Paper Billions' `74.2%` and the `70%+` target).
- **Filtered Two-Mode Music Bed ([`spec_part1.png`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/spec_part1.png)–[`spec_part3.png`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/spec_part3.png), [`audio_part1.mp3`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/audio_part1.mp3)–[`audio_part3.mp3`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/qa/audio_part3.mp3)):**
  - Zero `17 kHz` metronomic white-noise shaker clicks.
  - Audible comedic mode-switch to `bed_calm` (`lowpass=550`) during `HookMaya/HookFounder` (`8.47–14.03s`) and `SplitFounder/SplitMaya` (`36.73–42.33s`).
  - `Maya` phone call (`C17`, `39.29–42.08s`) uses a clean telephone bandpass (`350 Hz–3.2 kHz`).
  - **True Silence Drop (`50.82–51.42s`):** `silencedetect` confirms `0.600s` at **`-91.0 dB`** right before `C22`, with zero ringing `ding`/`sparkle` tails.

### Specific Weaknesses & Root Causes
1. **Unintended `0.55s` dead-air hole *inside* `C22` (`52.88–53.40s`, `-71.6 dB`):** Because `silenceGate` in [`MicroservicesVideo.tsx:108-113`](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark-v3/src/Microservices/MicroservicesVideo.tsx#L108-L113) kept music muted from `50.60s` to `54.25s`, Piper's `0.55s` mid-cue pause between `"Ten times faster."` and `"Trust me."` drops into total dead silence (`-71.6 dB`), making the final punchline sound like the audio glitched out. *Root cause: Execution + study-note gap (Study 05 §4.2 taught stopping stems before the silence drop, but did not specify resuming/holding bed timing vs internal TTS gaps on the final line).*
2. **Garbled Bot pronunciation (`23.21–30.59s`, `audio_part2.mp3`):** `"Timeout!"` is clearly heard as **`"Time up!"`**, and `"Calling"` has slight metallic consonant smearing from `aecho=0.8:0.45:4:0.22`. *Root cause: Execution (ignored Study 05 §4.1's listening check for `"Timeout!"`).*
3. **Speech vs. Bed level margin (`telemetry.json` & `volumedetect`):** `speech_active_median_dbfs` is **`-24.2 dBFS`** (`4.4 dB` quieter than Paper Billions' `-19.8 dBFS`), while the un-ducked outro music bed (`54.2–55.5s`) measures **`-23.6 dB`**, leaving insufficient speech-to-bed separation when the bed swells (`0.18–0.20`), and `riser.wav` (`3.65–5.15s`, `spec_part1.png`) still emits broadband hiss up to `16.5 kHz` (`vol=0.13`, not low-passed). *Root cause: Execution mix balance.*
4. **Thin bespoke foley:** `TwelveKitchens` (`16.63–22.87s`) and `FlatBill` (`5.13–7.13s`) lack kitchen/traffic/paper-tear foley beyond generic `pop`, `tick`, and `printer`. *Root cause: Execution SFX sourcing.*

---

## Priority Fix List (Next Iteration)

1. **Fix `C22` & `C13` TTS + `words.json` lip-sync:** Re-generate `C13` with phonetic `"Time-out!"` (verify `"Timeout!"` is intelligible), remove the `0.55s` pause inside `C22` (`"Ten times faster, trust me."`), resume `bed_main` gently or end cleanly after `"Trust me."`, and clamp `isSpeaking` against actual RMS voice energy so mouths never flap during silence.
2. **Raise cut density to `>= 28–34` cuts (`median <= 1.75s`, `0` holds `> 2.2s`):** Split `BotCalling` (`3.60s` → 3 cuts per hop), `SplitFounder/Maya` (`5.60s` → 4 tighter speaker punch-ins), `TwelveKitchens` (`3.34s` → 2 cuts), `HookMaya` (`3.00s` → 2 cuts), `PrimeStage` (`2.96s` → 2 cuts), and `FinalePayoff` (`3.47s` → 2 cuts).
3. **Fix visual layout collisions & bare rooms:** Move `OtsDoor` door frame or `MONTHLY CLOUD BILL` so the mullion doesn't bisect `$4,890/mo`; stagger `K7..K12` vertically/horizontally so every stall label is 100% readable; give `IntroBox`, `FortyNodes`, `CrackedScreen`, `OneBox`, and `TornPaperSplit` real room architecture (and Maya's video-call bezel); shrink `OUR STACK: ONE MONOLITH` inside the whiteboard border.
4. **Fix camera macro & parallax:** Zoom `BotRetry` to `z >= 5.5–6.5` (or scale `BotSprite` up) so the chest LED truly fills the viewport, wire `camX` into `StartupOffice` (`>= 200px` pan), and increase `TwelveKitchens`/`CloseKitchens` pans to `>= 220px`.
5. **Re-balance VO vs. Bed:** Bring active speech median up toward `-19.8 dBFS` (`-12 to -15 dB` above bed floor), low-pass `riser.wav` at `<= 4 kHz`, and build the promised `PLAN.md` animations (40-node shatter, traffic cones, split-flap flip + Founder jaw-drop inset, `K1 → 1 MONOLITH` morph).
