# Independent QA Audit Report: `MicroservicesBenchmark` (`out/test.mp4`)

**Evaluated Artifact:** [test.mp4](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/out/test.mp4) (`1920x1080`, `60 fps`, `3,510` frames, `58.50s`, `H.264 High` + `AAC LC 96 kHz`)  
**Production Plan & Cues:** [PLAN.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/PLAN.md), [cues.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/public/microservices/cues.json), [timing.ts](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/timing.ts)  
**Benchmark Rubric:** Study Notes `01`–`05` in [reference/paper-billions-yB0ZCC9-gfw/](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw)  

---

## Executive Scorecard

| Pillar | Verdict | Score | Core Finding |
|---|---|---:|---|
| **#1 Script Pattern & Dialogue vs. Narration** | **PASS** | **8.0 / 10** | Strong 56/44 split, <7.5s narration runs, snappy 2-line dialogue islands, self-talk, and full-circle callback; hurt by dense 15–18w clauses, erratic per-cue WPM (107–263), and un-set-up pizza metaphor. |
| **#2 Art & Prop Style** | **PARTIAL** | **5.5 / 10** | Bright clean `StartupOffice` + `GuyPro` gradients + calendar/pager/bill callbacks; hurt by Maya's "bald headband" hair rig bug, floating black-blob OTS + dual-CEO overlap, `"1"` reading as `"I"`, cropped labels, and flat unshaded diagram props. |
| **#3 Editing Pace & Animation Choreography** | **FAIL** | **4.5 / 10** | Telemetry (`42` cuts / `0.93s` median) is **fake-inflated** by **~72 single/two-frame 3x3 tiled compositor glitches**. True editorial pace is **20 cuts (`2.93s` mean, `15% <= 1.5s`)** with two 6s+ static-feel holds (`S9`, `S12`), fake gradient-wipe `WhipPanOverlay`, and non-word-synced continuous lip flaps. |
| **#4 Camera & Framing** | **PARTIAL** | **5.5 / 10** | Good continuous drift, `S2->S3` scale step-in, and `S17` pull-back; weakened by misapplied `snapIn` (81f stretch / bypassed), invisible `2.5D` parallax, `1.48x` timeout instead of `3.0x` macro, dual-CEO OTS bug, and cropped edge text (`S7`, `S9`). |
| **#5 Audio & Sound Design** | **PARTIAL** | **5.5 / 10** | Broadcast `-14.5 LUFS` / `2.2 LU` LRA / `-20.8 dBFS` speech + genuine `0.38s` hard silence drop (`53.66s`); undermined by relentless `17 kHz` metronomic click in `bed.wav` (`-9.3 dBFS` peaks, weak `-4.3 dB` ducking), no music mode-switch, dated TTS (`"monolith"` clipped), and garbled PacketBot words. |
| **Overall Benchmark Readiness** | **PARTIAL** | **5.8 / 10** | Good structural bones and audio loudness mastering, but render stability (72+ tile glitches), pacing density, camera/OTS polish, and music-bed quality fall visibly short of *Paper Billions*. |

---

## Pillar #1: Script Pattern & Dialogue vs. Narration

**Verdict:** **PASS** — **8.0 / 10**  
**Rubric:** [01-script-pattern-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md)

### Objective Evidence
- **Measured Script Metrics** (from [cues.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/public/microservices/cues.json), 16 cues):
  - **Word count & WPM:** `145` spoken words (note: [PLAN.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/PLAN.md#L5) states `142`) over `53.00s` active speech (`56.40s` voice track / `58.50s` video) = **`164.1 WPM` spoken** / **`148.7 WPM` overall** (Paper Billions target: `150–165 WPM`, `160.9 WPM` spoken).
  - **Narration vs. Character Split:** Narration = `6` cues, `81` words (**`55.9%`**), `29.37s` (**`55.4%`**). Character Dialogue & Self-Talk = `10` cues, `64` words (**`44.1%`**), `23.63s` (**`44.6%`**). (Paper Billions: `64.1%` narration / `35.9%` dialogue; [PLAN.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/PLAN.md#L12) target `57.7% / 42.3%`).
  - **10-Second Breathing Rule:** Longest single narration cue is `6.18s` (Cue 14, `45.23–51.40s`), and longest consecutive narration run is `7.51s` (Cues `04+05`, `9.28–16.80s`). Passes the `10–15s` cap easily.
  - **Dialogue Islands:** Snappy 2-line exchanges (`4.77s`, `3.92s`, `6.22s`, `4.93s`, `4.76s`), matching Paper Billions' `5.93s` median.
  - **Story Spine & Callbacks:** Uses the Hook 2-line CEO/Maya gag (`4.23–9.00s` voice / `4.73–9.50s` video) mirrored verbatim with ironic flip at the finale (`51.64–56.40s` voice / `52.14–56.90s` video), process self-talk via PacketBot (`27.54–31.87s`), and nuanced resolution (`"solve thousand-engineer politics, not startup speed"`).

### Specific Weaknesses & Gaps
1. **Multi-Clause Narration Beats Exceeding the `<= 8 Words` Rule:**
   - Study 01 enforces `<= 8 words` per spoken beat (Paper Billions averages `6.7w` narration / `6.1w` dialogue). Here, Cue 05 (`18w`), Cue 11 (`16w`), Cue 08 (`15w`), and Cue 14 (`15w`) are delivered as monolithic blocks, with **no rendered captions** to chunk them.
2. **Wild Per-Cue Speaking Speed Swings (`107–262.5 WPM`):**
   - Cue 06 (`"Why is a login taking two seconds?"`, `1.60s`) races at **`262.5 WPM`**, Cue 04 (`"Now? They're jamming them back together."`, `1.52s`) hits **`236.8 WPM`**, and Cue 15 (`"How fast is our new monolith?"`, `1.54s`) hits **`233.5 WPM`**, whereas Cue 16 (`107.2 WPM`) and Cue 13 (`116.0 WPM`) drag at half that speed.
3. **Un-Set-Up One-Off Pizza Metaphor (No Setup, No Callback):**
   - Unlike Paper Billions' buffet analogy (explicitly introduced by the narrator and called back 7 minutes later), `"Because the oven has to mail the cheese"` (`18.73–20.92s` voice) drops in with zero narrative setup and is never revisited.
4. **Missing Press Q&A Pattern (#5) & Audience Stat Reaction (#3), Plus Confusing `CEO` vs. `Founder` Split:**
   - Prime Video's `-90%` stat (`Cue 11`) has no press-quote Q&A or `"Wait, 90%?!"` audience-proxy disbelief (`Cue 12` pivots straight to `"Monoliths aren't illegal?"`). Meanwhile `cues.json` labels `ceo` (`Cues 02, 15`) and `founder` (`Cues 06, 12`) as separate speakers, yet both sound identical vocally and act like the same boss role.
5. **Root Cause in Study Notes?** **Partial.** [01-script-pattern-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md) models a 15-minute script (7-part macro arc) and gives per-60s ratio targets, **but omits a 60-second micro-compression rule** explaining how many real-world proofs/analogies can fit in `<60s` without forcing 16–18w narration sprints at `190–260 WPM`.

---

## Pillar #2: Art & Prop Style

**Verdict:** **PARTIAL** — **5.5 / 10**  
**Rubric:** [02-art-prop-style-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md)

### Objective Evidence
- **Luminance & Saturation** ([telemetry.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/qa/telemetry.json)):
  - `avg_luminance_255 = 175.1` (Paper Billions: `125.5`; noticeably brighter/paler than Paper Billions' warm `115–145` mid-tones).
  - `dark_frames_pct = 12.8%` (Paper Billions: `18.6%`; cleanly reserved for `S4` black card `9.65–11.50s` and `S12` Prime Video dark spotlight stage `34.42–40.42s`).
  - `avg_saturation_pct = 18.6%` (Paper Billions: `32.8%`; backgrounds in `S6`, `S9`, `S10`, `S15` are overly washed/desaturated).
- **What Works:** `StartupOffice` ([sets.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/sets.tsx)) executes the 4-layer stack cleanly (blurred skyline/cubicles behind glass -> sharp wall calendar `JAN`→`FEB`→`MAR`→`APR 2026` + whiteboard + overflowing trash can -> `GuyPro` shading + leather chair/desk highlights -> coffee steam). `S11FlatLayBill` (`32.45–34.42s`) and `S12PrimeVideo` (`34.42–40.42s`) look crisp and well-grounded.

### Specific Weaknesses & Bugs (Cited from Stills & Strips)
1. **Maya & Dev #4 "Bald Forehead Headband" Hair Rig Bug (`06.5s–09.6s`, `12.5s`, `16.5s`, `19.5s`, `41.0s`, `43.5s`, `54.5s`, `57.0s`):**
   - Observed in `qa/strip_part1.jpg` (`7.0s`, `12.5s`, `19.5s`) and `qa/strip_part2.jpg` (`43.5s`, `54.5s`, `57.0s`): `GuyPro`'s `hair="bob"` ([guyPro.tsx:163-164](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/guyPro.tsx#L163-L164)) draws a curved hair crescent across Maya's brow, leaving an exposed flesh-colored skull dome above a black band so Maya looks bald with a headband in every scene.
2. **Detached Black-Blob `OtsShoulder` + Simultaneous Dual-CEO Bug (`6.5s–9.6s`, `42.3s–45.6s`, `53.8s–56.2s`):**
   - In `S3` (`6.5–9.0s`), `S14` (`42.5–45.0s`), and `S17` (`54.0–56.0s`), [OtsShoulder](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/kit.tsx#L129-L138) renders as a blurred black lollipop (`circle` floating above a trapezoid) hovering over the desk/mug.
   - At **`55.8–56.2s`** (`S17CallbackMaya`, [scenesB.tsx:572-580](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/scenesB.tsx#L572-L580)), the real seated CEO fades/reveals at `pull > 0.25` while the giant OTS CEO silhouette stays visible until `pull < 0.7`, putting **two CEOs in the shot simultaneously** before the silhouette abruptly pops off.
3. **Typography Ambiguity & Severe Text/Edge Overlaps:**
   - **`"1"` reads as `"I"` (`40.6s–42.2s`, `52.0s–58.5s`):** In Kalam Bold, `"1 MONOLITH?!"` (`41.0s`) and `"1 CLEAN MONOLITH"` (`57.0s`) visually read as **`"I MONOLITH?!"`** and **`"I CLEAN MONOLITH"`**.
   - **Cropped Edge Labels:** `"PIZZA KITCHEN"` is clipped to **`"ZZA KITCHEN"`** at top-left (`17.4–19.1s`), `"CHEESE SERVICE A"` clips off the left edge (`20.5–21.5s`), and `"BILLING +120ms"` is sliced in half at the right edge (`21.6–24.0s`).
   - **Prop Overlaps:** At `3.5s` (`S1`), `SVC-3`/`SVC-4` cover `"ARCHITECTURE v4.2"` and the `MICROSERVICES 40` badge covers the `APP` crate. At `16.5s` (`S6`), `K8S GUIDE` and `TOTAL USERS 10` float across the devs' bodies over a paper-thin bench. At `31.5s` (`S10`), a giant red `X` strikes directly over `"CRASHED!"` and PacketBot's antenna. At `19.5s` (`S8`), Maya blocks the bottom of `OVEN SERVICE B`.
4. **Empty/Unpolished Secondary Sets (`S6`, `S7`, `S9`, `S15`):**
   - Unlike `StartupOffice`, `S6` (`14.7–17.4s`), `S7` (`17.4–19.18s`), `S9` (`21.6–27.95s`), and `S15` (`45.6–52.02s`) drop the 4-layer depth stack for blank gradient voids (`#fef3c7`, `#f3f1eb`, `#ecfdf5`) and flat solid-fill rectangles with no gradients, bevels, or physical world props (no real pizza oven/pizza, no bar monitor with popping red flag, no newspaper).
5. **Root Cause in Study Notes?** **Mostly execution**, though [02-art-prop-style-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md) didn't flag Kalam's serifless `"1"` ambiguity or insist that abstract/metaphor stages (`S7`, `S15`) retain midground architecture rather than falling back to empty gradient voids.

---

## Pillar #3: Editing Pace, VO-to-Visual Mapping & Animation Choreography

**Verdict:** **FAIL** — **4.5 / 10**  
**Rubric:** [03-editing-pace-animation-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/03-editing-pace-animation-study.md)

### Objective Evidence
- **Critical Telemetry Audit — `qa/telemetry.json` vs. Ground Truth:**
  - [telemetry.json](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/qa/telemetry.json) reports `hard_cuts_count: 42`, `shot_length_median_s: 0.93`, `shot_length_mean_s: 1.35`.
  - **Direct frame inspection of `out/test.mp4` proves this is false.** A 60-fps frame-diff scan (`task-79`) detected **81 single/two-frame flash events** (`~72` after subtracting 9 intentional `MangaImpact` alternating frames), where individual frames corrupt into a **3x3 tiled mosaic of the scene** (`MAD 23.5–69.2`) and immediately snap back (`d_skip 0.1–2.8`). Verified visually in 10-fps micro-strips and exact H.264 frame dumps at **`4.60–4.63s` (frames 276–278)**, **`16.33s` (f980)**, **`18.43s` (f1106)**, **`20.43s` (f1226)**, **`44.03s` (f2642)**, and **`57.33s` (f3440)**.
  - **True Editorial Pace:** Stripping compositor glitches leaves **20 real visual cuts** (`S1–S17` + 2 `MangaImpact` + 1 `Iris`) over `58.50s`:
    - **True Mean Shot Length:** **`2.93s`** (vs. Paper Billions `2.14s`)
    - **True Median Shot Length:** **`~2.56s`** (vs. Paper Billions `1.73s`)
    - **Short Shots (`<= 1.5s`):** **`15.0%`** (`3/20`) vs. Paper Billions **`42.9%`**!
- **Cadence & Static Holds:**
  - On the 30-fps story grid, median even/odd frame MAD is `1.00` / `1.03` (smooth 30-fps cadence, not stepped on 2s). However, `19.3%` (`677/3509`) of 60-fps frames have `MAD < 0.15` (vs. `6.0%` claimed in `telemetry.json`), with `1.82s` near-static hold during `S4` (`9.67–11.48s`).

### Specific Weaknesses & Gaps
1. **72+ Corrupted 1–2 Frame 3x3 Tiled Compositor Glitches:**
   - Roughly once every second (`1.45s`, `3.20s`, `4.07s`, `4.60s`, `5.30s`, `6.67s`, `12.37s`, `16.33s`, `18.43s`, `20.43s`, `21.62s`, `43.80s`, `44.03s`, `55.27s`, `57.33s`), Skia/Chromium's SVG `filter: blur(...)` inside CSS-transformed `<CamPro>` divs glitches for `16–33ms` into a repeated 3x3 grid. This is a severe visual defect in the rendered MP4.
2. **Failure of Pattern A (Clause-by-Clause Literalization) & 6-Second Stalls:**
   - **`S1` (`0.00–4.65s`):** Holds one wide office room for `4.65s` across the entire 11-word hook sentence (Paper Billions splits its first sentence into 5 distinct cuts/beats in `6.25s`).
   - **`S9` (`21.60–27.95s`):** Holds **one static-feel split-screen diagram for `6.35s`** (`strip_part1.jpg` `21.5–27.5s` looks nearly identical across 13 frames).
   - **`S12` (`34.42–40.42s`):** Holds **one dark room for `6.00s`**; from `37.5s` to `40.4s` (`strip_part2.jpg`), nothing animates beyond a tiny drift while the VO finishes.
3. **`WhipPanOverlay` Is a Beige Fog Flash, Not a Whip-Pan (`14.5s`, `17.2s`, `34.3s`):**
   - [WhipPanOverlay](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/kit.tsx#L204-L221) sweeps a translucent beige CSS gradient over a stationary scene (`scenesA.tsx:303`, `scenesB.tsx:242`)—neither the outgoing nor incoming scene actually translates horizontally, and at `14.5s` (`S6`) it flashes into a barren table before the 5 devs pop in.
4. **Un-Synced Continuous Mouth Flapping:**
   - `GuyPro` drives `talkOpen` via a pure `Math.sin` oscillator whenever `talk` is true, and `S7`, `S8`, `S10`, `S13`, `S14`, `S16` hardcode `talk={true}` across the entire scene window—so characters flap their mouths through silent pauses before/after their lines.
5. **Root Cause in Study Notes?** **Partially.** [03-editing-pace-animation-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/03-editing-pace-animation-study.md) says `"0.25s horizontal whip-pan"` / `"fast horizontal translate + CSS blur(12px 0)"` without specifying how to translate *both* outgoing & incoming scenes in Remotion, and didn't warn against Chromium SVG `filter: blur()` + CSS `transform` tiling bugs or mandate audio-envelope lip-sync. However, holding `S9` (`6.35s`) and `S12` (`6.00s`) directly violates the study's explicit `MAX_HOLD_FRAMES = 45 (1.5s)` rule.

---

## Pillar #4: Camera & Framing

**Verdict:** **PARTIAL** — **5.5 / 10**  
**Rubric:** [04-camera-framing-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/04-camera-framing-study.md)

### Objective Evidence
- Every active scene except `S4` (`TextCard`) uses continuous `<CamPro>` zoom/pan + gentle sinusoidal handheld drift; shake (`shake=14`) is properly restricted to the timeout crisis (`31.08–32.45s`); `S2->S3` steps in `+25%` (`1.22x -> 1.52x`); `S17` performs a `1.55x -> 1.00x` pull-back payoff (`55.9–57.0s`).

### Specific Weaknesses & Gaps
1. **Broken/Misused `snapIn` Curve (`S1`, `S6`):**
   - `S1Explode` ([scenesA.tsx:60](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/scenesA.tsx#L60)) passes `t={0} dur={1}` to `CamPro`, bypassing `curve="snapIn"` completely and substituting a gentle `10f` `easeIO` (`1.12x -> 1.36x`) instead of a `6–8f` `1.0x -> 2.5x` punchline snap.
   - `S6FiveDevs` ([scenesA.tsx:318](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/scenesA.tsx#L318)) applies `curve="snapIn"` over the **entire 81-story-frame (`2.70s`) scene** (`1.0x -> 1.12x`), causing the camera to sit frozen for ~2s before drifting 12%—the exact opposite of a punchline snap-zoom.
2. **Imperceptible `2.5D` Parallax (`S8PizzaMaya`, `19.18–21.60s`):**
   - While `ParallaxLayer` uses `0.35 / 0.65 / 1.0`, the camera barely moves (`cx: 980 -> 1020`) while the floor (`y=810`) isn't even inside a `ParallaxLayer`, and `CHEESE SERVICE A` slides off-screen left (`20.5–21.5s`), failing to deliver Paper Billions' `2.6x` 3D dolly feel (`149.7–150.4s`).
3. **Under-Scaled Timeout Shot (`S10`, `31.08–32.45s`):**
   - Paper Billions cuts to an **Extreme Macro (`~3.0x`)** on the chest LED + reflection + motion blur (`239.7–241.8s`). Here, `S10` only zooms to **`1.48x`**, leaving the whole `BILLING` and `AUDIT` booths in frame with zero motion blur.
4. **Flawed OTS & No True Two-Plane Rack Focus (`S3`, `S14`, `S17`):**
   - `FocusLayer` on Maya is hardcoded `blur={0}` ([scenesA.tsx:203](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/scenesA.tsx#L203)); only the detached black-circle `OtsShoulder` blurs (`1.5px -> 7.5px`), and `S13->S14` only steps `+15%` (`1.32x -> 1.52x`, below the `+20–35%` minimum cut-jump rule), plus `S17` doubles the CEO (`pull 0.25..0.7`).
5. **Zoom/Pan Cropping Bugs (`S7`, `S9`):**
   - `S7` (`17.4–19.18s`) zooms to `[520, 560, 1.24..1.30]`, slicing `"PIZZA KITCHEN"` at the top-left; `S9` (`21.6–24.5s`) centers `[740, 540, 1.08]`, slicing `"BILLING"` down the middle.
6. **Root Cause in Study Notes?** **No** (except edge-safety warnings). [04-camera-framing-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/04-camera-framing-study.md) gave exact specifications (`6–8f` snap-zoom, `3.0x` macro, `2.6x` parallax, `+20–35%` step-ins, two-plane rack focus), and the implementation missed or miswired them.

---

## Pillar #5: Audio & Sound Design

**Verdict:** **PARTIAL** — **5.5 / 10**  
**Rubric:** [05-audio-sound-design-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md)

### Objective Evidence
- **Mastering Telemetry (`ffmpeg ebur128` on `out/test.mp4`):**
  - **Integrated Loudness:** **`-14.5 LUFS`** (Paper Billions: `-14.7 LUFS` — excellent).
  - **Loudness Range (LRA):** **`2.2 LU`** (`-15.7` to `-13.5 LUFS`; exact match to Paper Billions' `2.2 LU`).
  - **True Peak:** **`-1.6 dBFS`** (slightly hotter than Study 05's `-2.0 dBFS` target and Paper Billions' `-2.5 dBFS`).
  - **Speech Active Median:** **`-20.8 dBFS`** (Paper Billions: `-19.8 dBFS`).
  - **Verified Hard Silence Drop:** `ffmpeg silencedetect` confirms **`0.383s`** true silence (`-118.7 dBFS` RMS) at **`53.66–54.04s`** right before Maya's final punchline (`"Still boring, sir. Everything works."`).

### Specific Weaknesses & Gaps (Auditory + Spectrogram Inspection)
1. **Fatiguing Metronomic `17 kHz` Click Track in `bed.wav` & Weak Ducking:**
   - Visible across all three spectrograms ([spec_part1.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/qa/spec_part1.png), [spec_part2.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/qa/spec_part2.png), [spec_part3.png](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/qa/spec_part3.png)) and clearly audible in [audio_part1.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/qa/audio_part1.mp3)–[audio_part3.mp3](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/qa/audio_part3.mp3): `bed.wav` (`-17.0 LUFS` raw) fires **`77` sharp broadband spikes up to `17 kHz`** (`~0.4s` grid / `0.78s` major peaks), hammering non-stop like a dry metronome click.
   - During pauses (`0.1–0.45s`, `9.52–9.75s`, `57.0–58.0s`), bed peaks hit **`-9.3 to -12.9 dBFS`** (`-24.2 to -29.3 dBFS` RMS), and under speech `bedVol` ([MicroservicesVideo.tsx:82](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/src/Microservices/MicroservicesVideo.tsx#L82)) only ducks `0.36 -> 0.22` (**`-4.3 dB`**, vs. Study 05's **`-12 to -15 dB`** target), so the hi-hat click fights the dialogue and artificially inflates `telemetry.json`'s `cuts_with_sfx_transient` (`83.3%`).
2. **No Comedic Music Mode-Switch:**
   - Paper Billions switches from tense documentary pulse to light pizzicato at the `9.0s` CEO comedy beat. Here, the identical robotic loop plays from `0s` to `58.5s` (modulo the `0.38s` mute at `53.66s`).
3. **Dated Local TTS Quality, Clipped Ending, & Identical Boss Voices:**
   - Listening to `audio_part1–3.mp3`: Narrator/CEO/Maya use robotic concatenative-sounding voices (`"Now? They're jamming them back together"` at `9.8s` sounds clipped/rushed; `"How fast is our new monolith?"` at `52.1s–53.6s` clips/swallows the `"th"` on `"monolith"`).
   - `ceo` (`4.23s`, `51.64s`) and `founder` (`17.00s`, `40.02s`) sound vocally identical despite being visually distinct characters, and `founder` (`40.02s`) exhibits pitch-shift warble.
4. **Garbled PacketBot Intelligibility (`28.0–32.4s`) & Missing Physical Foley:**
   - Heavy `aecho` + `flanger` makes `"Checking auth! Calling billing! ... Oops, timeout, retrying!"` sound like `"Checking ott! ... Oops, time-up, retrying!"`.
   - `S11` (`32.45s`, `CLOUD BILL`) lacks printer/paper foley, `S10` lacks steam hiss, and subtle `pop`/`tick` cues get masked by `bed.wav`'s `17 kHz` click track.
5. **Root Cause in Study Notes?** **Partially.** [05-audio-sound-design-study.md](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md) gives exact loudness and EQ filter commands, **but did not specify music-bed spectral/transient cleanliness** (avoiding harsh `17 kHz` ticks that clash with VO/SFX telemetry), warn about `aecho`+`flanger` hurting consonant clarity, or set a minimum TTS naturalness bar.

---

## Top Priority Fix List (In Order of Impact)

1. **Eliminate the 72+ 3x3 Tiled Compositor Glitches:** Replace CSS `filter: blur(...)` inside CSS-transformed `<CamPro>` divs (e.g., `StartupOffice`, `OtsShoulder`, `S5`, `S6`, `S7`, `S8`, `S10`) with SVG `<feGaussianBlur>` or pre-softened low-contrast colors, and re-verify zero single-frame MAD spikes.
2. **Fix `bed.wav` & Audio Mix:** Strip/low-pass the relentless `17 kHz` metronome tick, drop bed floor to `-30 to -34 dBFS` (`-12 to -15 dB` duck under VO), add a comedic pizzicato mode-switch on CEO/Maya beats, soften PacketBot's `aecho` so `"auth"`/`"timeout"` stay crisp, and re-generate `"How fast is our new monolith?"` without clipping `"th"`.
3. **Break Up `S1` (`4.65s`), `S9` (`6.35s`), and `S12` (`6.00s`) into Clause-by-Clause Beats:** Add real cutaways/macro push-ins every `1.2–1.7s` (including a `3.0x` macro closeup on `823ms / ERR 504`), replace `WhipPanOverlay` with actual dual-scene horizontal translation, and drive `talk` mouth flaps from cue/word timestamps rather than full-scene booleans.
4. **Fix Character Rig & Framing Bugs:** Fix `GuyPro` `hair="bob"` bald-forehead geometry, replace floating-circle `OtsShoulder` with proper neck/shoulder framing (and hide it before revealing the seated CEO at `55.5s`), fix `"1"` vs. `"I"` font ambiguity on whiteboards, and adjust `S7`/`S9` camera centers so `"PIZZA KITCHEN"` and `"BILLING"` aren't cropped.
