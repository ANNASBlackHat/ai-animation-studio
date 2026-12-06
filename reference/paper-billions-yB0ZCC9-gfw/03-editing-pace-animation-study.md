# Editing Pace, VO-to-Visual Mapping & Animation Choreography Study

**Reference Video:** *Why Companies Are Hiring Humans Again* (`Paper Billions`, 15:06, 30 fps, 27,169 frames, `yB0ZCC9-gfw`)  
**Methodology:** Full 27,169-frame pixel-diff telemetry (`frame_diff.json`) aligned to SRT cues + 4-fps annotated filmstrip inspection across 5 peak-speed sequences ([strips/](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/strips)).

---

## 1. Macro Pace Telemetry (The "3–4 Words Per Beat" Engine)

| Metric | Measured Value | What It Means |
|---|---:|---|
| **Hard Cuts** | **418** | Median shot length **1.73s** (mean **2.14s**) |
| **Short Shots (≤ 1.5s / ≤ 2.5s)** | **42.9%** / **71.7%** | Nearly 3 out of 4 shots end within 2.5 seconds |
| **Total Visual Beats** *(cuts + in-scene pops)* | **577** | **Median 1.23s** between visual changes (mean **1.55s**) |
| **Words per Visual Beat** *(at 160.9 WPM)* | **~3.3 – 4.1 words** | Matches your observation: every 3–4 words, *something* changes on screen |
| **Motion Coverage** | **82.7%** of all frames | Only 17.3% of frames are static (`MAD < 0.15`); screen almost never freezes |
| **Animation Cadence** | **Smooth 30 fps** | Only 2.6% of motion windows step on 2s (median odd/even diff ratio `1.06`) |

### Pace by Story Section
| Section | Duration | Hard Cuts | Sec / Cut | Visual Beats | Sec / Beat |
|---|---:|---:|---:|---:|---:|
| **Hook (0:00–0:36)** | 36s | 27 | **1.33s** | 29 | **1.24s** |
| **Act 1 (Setup/Buffet)** | 128s | 62 | 2.06s | 89 | 1.44s |
| **Act 2 (Tokens/Agents)** | 115s | 49 | 2.35s | 66 | 1.74s |
| **Act 3A (Uber/Nvidia)** | 64s | 30 | 2.13s | 38 | 1.68s |
| **Sponsor Bridge** | 93s | 44 | 2.11s | 48 | 1.94s |
| **Act 3B (Tokenmaxxing)** | 152s | 69 | 2.20s | 104 | 1.46s |
| **Act 4 (Snap-Back)** | 91s | 38 | 2.39s | 62 | 1.47s |
| **Act 5 (Math/Reversal)** | 114s | 59 | 1.93s | 82 | **1.39s** |
| **Act 6 (Resolution)** | 64s | 31 | 2.06s | 47 | **1.36s** |

*Peak bursts* hit **0.75s – 0.86s per visual beat** (~2 words per beat), e.g., `09:05–09:17` (Salesforce/Microsoft), `02:25–02:37` (Buffet), and `12:30–12:42` (CommBank/Taco Bell).

---

## 2. VO-to-Visual Mapping Rules (Observed in Filmstrips)

Every VO clause (typically **3–6 words**) triggers an immediate visual event—**hard cuts land within 1–2 frames (`0.03–0.07s`) of the VO clause start**:

### Pattern A: Clause-by-Clause Literalization (`01_hook.jpg`, `0:00–0:09`)
Instead of 1 wide shot for a 2-sentence hook, the 1st sentence alone breaks into **5 visual beats**:
1. *"Companies"* (`0.00–0.75s`): Two execs hugging glowing `AI` chip → `0.75s` punch-in zoom.
2. *"cut thousands of jobs"* (`1.00–2.00s`): Support floor with live counter `JOBS CUT: -1,000 → -5,000 → -8,000 → -12,000` ticking every `0.25s` as workers vanish.
3. *"because AI was supposed to be"* (`2.25–2.75s`): **0.25s horizontal whip-pan** → robot wheels into center.
4. *"almost free."* (`3.00–4.50s`): Robot flips out `PRICE` tag → flips to `$0.00`.
5. *"Now some of them are getting the bill"* (`4.75–6.25s`): Printer spits a growing receipt while coins/paper stack.
6. *"and the AI costs more than the people did."* (`6.50–8.75s`): **Black Kinetic-Type Breather Card** — strips all imagery to pure black + handwritten text, resetting viewer attention before the CEO office scene (`9.00s`).

### Pattern B: Staggered 0.25s Micro-Pops Inside One Shot (`04_fastest_msft.jpg`)
When a single setup lasts 2–4 seconds, **one new element pops or ticks every 0.25s (7–8 frames)** so the frame stays alive:
- `545.50s–547.25s` (*"I finished everything early"*): `TO DO` whiteboard checks off items green one-by-one at `546.25s`, `546.50s`, `546.75s`.
- `551.00s–553.25s` (*"Last December, it opened Claude Code to thousands of its staff"*): Snowy doors (`DEC`) → 1st worker arrives (`551.75s`) → 2nd pops in (`552.00s`) → 3rd pops in + doors glow open (`552.25s`) → crowd streams in (`552.50–553.00s`).
- `553.50s–557.50s`: Cut to `PICK UP YOURS` counter where a `THOUSANDS OF STAFF` grid fills row by row while two characters walk across carrying Claude boxes.

### Pattern C: Escalation + Physics Gag (`03_selftalk.jpg`, `230.00s–243.75s`)
1. **Prompt line** (`230.00s`, *"Fix the typo on the homepage"*): Tight shot on `WELCOME TO OUR COMPNY` monitor + CEO.
2. **Action** (`231.75s`, *"On it! First, I'll open every file we own"*): Cut wide; robot meter ticks `$0.04 → $0.15 → $0.31 → $2.91` → at `233.25s` **hundreds of colored files explode out of the robot**.
3. **Reaction cut** (`234.25s`, *"It's one letter"*): Cut to CEO as papers rain onto his head (`235.25s`).
4. **Loop & overheat** (`235.50s`, *"Reading. Thinking. Trying a fix"*): Robot emits rising **white steam puffs** while chest LED sprints `$22.43 → $58.24`.
5. **Break shock** (`237.50s`, *"Oops, that broke something"*): **0.25s B&W manga impact frame** → `237.75s` monitor is cracked/glitched!
6. **Extreme meter closeup** (`239.75s`, *"Is the thinking free, at least?"*): Macro zoom on robot meter (`$65.08 → $79.62`) with slight shake/motion blur.

### Pattern D: Ticking Numbers on Screen (`05_tacobell.jpg`, `748.50s–762.50s`)
Almost every high-energy shot has a **live ticking number** syncing visually to the VO:
- `CALLS WAITING`: `12 → 13 → 14 → 61 → 99+` (`749.25–750.75s`).
- Taco Bell order screen: `WATER x428 → x3,078 → x14,090 → x18,000` (`758.75–759.50s`) → **0.25s whip-pan** (`760.00s`) → **cup eruption** (`761.75–762.50s`).

---

## 3. The 5 Transition & Punctuation Tools (Why Cuts Feel Smooth, Not Jarring)

1. **0.25s Directional Whip-Pan Blur (`~6–8 frames`):** Used when jumping locations (`2.25s`, `150.50s`, `549.00s`, `760.00s`). Fast horizontal translate + CSS `blur(12px 0)` or directional blur hides the location jump and preserves kinetic energy.
2. **1.15x–1.35x Punch-In Cut (Same Room, Tighter Framing):** Used on dialogue replies (`12.25s`, `14.00s`, `547.50s`, `750.25s`). Zero new art needed—just scale/crop the same SVG stage onto the responder.
3. **Black Kinetic-Type Breather Cards (`1.5–2.5s`):** Seen at `6.50–8.75s`, `146.00–147.00s`, `751.75–753.00s`. Word-by-word handwritten text on pure `#000` clears visual noise before an act turn.
4. **0.25s B&W Manga Speedlines (`~6–8 frames`):** Seen at `237.50s` (and earlier `cut_012`, `cut_047`). High-contrast radial lines for instant shock/punchline punctuation.
5. **Iris / Screen Wipe (`~0.3s`):** Seen at `749.00s` (circular wipe zooming out of a computer screen into an office).

---

## 4. Why Generic AI Video Code Feels Slow — And Your Remotion Fix

| What AI Usually Generates | What Paper Billions Does Instead | Remotion Helper to Build in `kit.tsx` |
|---|---|---|
| 1 shot = 1 whole sentence/paragraph (3–6s) | **1 visual beat = 1 clause (3–5 words, ~1.2–1.7s)** | For a **55–60s** test, plan **>= 28–34 distinct visual cuts/crops** (`median shot <= 1.75s`, `>= 35%` shots `<= 1.5s`, **zero holds > 2.2s**!). Split any 3–5s beat (balance scale, case study, kitchen relay) into 2–3 cuts/crops! |
| All props appear together at `frame 0` | **Staggered `0.20–0.30s` (6–9f) pop-ons** | `staggerPop(f, baseF, step = 7, i)` with overshoot spring |
| Static numbers (`"$12,000"`, `"18,000"`) | **Live ticking counters** during VO buildup | `<TickerCounter from={0} to={18000} startF={...} dur={24} />` |
| Translucent color wipe over a static scene | **True dual-scene 0.25s horizontal whip-pan** | Wrap outgoing (`translateX(0 -> -1920)`) and incoming (`translateX(+1920 -> 0)`) scenes across `6–8f` with crisp SVG speed-streak overlays (**no CSS `filter: blur()` on transformed `div`s**) |
| Guessed `TextCard` timing & `talk` across silences | **Word-level Whisper sync (`words.json`)** | Always run `node scripts/transcribe.mjs` to generate `words.json`; drive **both** `TextCard` word reveals AND `talk` lip flaps from actual active word intervals (`[w.start - 0.03, w.end + 0.04]`) so mouths pause during mid-cue silences |
| Stepping everything on 2s (`12fps`) | **Smooth 30fps** camera pans, pops, and UI ticks | Keep camera/counters smooth 30fps (reserve `on2s` only for hand-drawn chatter/jitter) |

### Post-Render Verification
1. Verify **every animation/prop promised in `PLAN.md`** (e.g. speedlines, shrinking receipt, 12 stalls) actually appears in the rendered stills.
2. Run a 60fps frame-diff scan (`MAD >= 15`) and inspect any `1–2 frame` flash spikes to verify **zero 2×3 / 3×3 tiled compositor glitches** (`Config.setChromiumOpenGlRenderer("swiftshader")` in `remotion.config.ts` prevents Chromium GPU tile corruption).
