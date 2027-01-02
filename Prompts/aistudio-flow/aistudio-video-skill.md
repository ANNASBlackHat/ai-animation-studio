# 2D Cartoon Explainer Video Builder (Google AI Studio Skill)

Paste this document into **Google AI Studio (Build)** along with the files in this bundle:
1. **`guy.tsx`** (standalone 2D character rig — zero Remotion dependencies)
2. **`plan.md`** (your finalized script & storyboard)
3. **`voice.mp3`** (if pre-generated locally; otherwise use your API key in-app)
4. **`words.json`** (`[{ "text": "...", "startMs": 0, "endMs": 320 }]`)
5. **`bed.wav`** *(optional background music bed)*

---

## Prompt to AI Studio

You are building an **interactive 2D cartoon explainer video player + exporter** as a **React + Vite + TypeScript** web app, rendered at **1080×1920 (vertical 9:16)** (or `1920×1080` if specified in `plan.md`) inside an SVG `<svg viewBox="0 0 1080 1920">` stage.

### 1. App Shell, Playback & Export Controls
Build a clean dark-studio UI around the scaled stage:
- **Transport:** Play / Pause button, timeline scrubber (`0` to `totalDurationSec`), current time (`00.0s`) and frame (`f` at `30 fps`) readout, and a **Safe-Zone Overlay toggle** (draws semi-transparent guides for top 10% `y < 192` and bottom 20% `y > 1536` on 9:16).
- **Audio Sync:**
  - If `voice.mp3` (and optional `bed.wav` ducked to `0.12` under speech, `0.06` on black text cards, fading out on the end card) are provided, load them via HTML5 `<audio>` / Web Audio API synced to the playhead.
  - If no `voice.mp3` is provided and the user supplies an API key in the UI, provide a simple TTS generator panel using the script in `plan.md`.
  - Synthesize lightweight Web Audio API SFX (`pop`, `tick`, `thud`, `whoosh`, `sparkle`, `ding`) on scene cuts and prop pop-ins when playing.
- **Export Video Button:** Include an **Export Video** button that renders the SVG stage frame-by-frame onto an offscreen `<canvas>` (at `1080×1920` or `720×1280` option) combined with the mixed audio (`voice.mp3` + `bed.wav` + SFX) using `MediaRecorder` / WebCodecs and downloads the resulting `.webm` / `.mp4` file with a progress bar.
- **Deterministic Frame Engine:** Drive all animations from a single `f` (story frame at `30 fps`, `f = currentTime * 30`). Write small pure helpers:
  - `interpolate(v, [in0, in1], [out0, out1], { clamp: true })`
  - `spring(f, startF, durationF)` (smooth overshoot settle over `0.20–0.30s`)
  - `staggerPop(f, atSec)` (returns `0 -> 1` scale with slight overshoot)

### 2. Visual Style Contract (2D Flat Cartoon)
- **Outlines & Fills:** Flat 2D shapes with **4–6px `#2b2622` dark-ink outlines** (`strokeLinecap="round"`, `strokeLinejoin="round"`). **Never** use 3D, neon HUDs, gradients on black cards, or CSS/SVG `<feTurbulence>` blur filters.
- **Palette:** Warm retro carton — Kraft `#d9b77c`, Cream `#f6f3ec`, Ink `#2b2622`, Stamp Red `#c8352b`, Bay Teal `#2f6f6b`, Mustard `#e0a33b`, Dusk Blue `#2c3a5c`, Asphalt `#4a4f57`.
- **Typography (load via Google Fonts in `index.html`):**
  - `Caveat Brush` — black `TextCard` breathers and bold headlines.
  - `Kalam` (700) — in-scene signs, labels, footnotes, and burned-in captions.
- **Film Finish (`<FinishV>`):** Apply a subtle radial vignette and light CSS noise/grain overlay on cartoon scenes (omit on black `TextCard`s and the final end card).

### 3. Character Design (`<Guy>` — Use Attached `guy.tsx` As-Is)
- **Copy/import the attached `guy.tsx` (`<Guy>`, `CAST`, `SKIN`, `O`) into `src/components/guy.tsx` without rewriting it.** It is already standalone (zero Remotion imports).
- **Proportions & Rig:** Feet at `y = 0`, head center at `-262`, mouth at `-224`, shoulders `±50 / -172`, `id` must be unique per `<Guy>` on screen.
- **Variety:** Build `cast.ts` from `CAST` + `SKIN` using `hair`, `outfit`, `bottom`, `beard`, `hat`, `glasses`, `elder`, `seated`, `back`, `talk`, `armL`/`armR`, `handL`/`handR`, `front`, and `emote`.
- **Rule:** Never cover a character's face or mouth with props, signs, or captions.

### 4. Vertical 9:16 Safe Zones & Captions
- **Safe Box:** Keep all hero faces, signs, labels, and key action inside `x: 60–1020`, **`y: 192–1536`** (outside top 10% and bottom 20%).
- **Burned-in Captions:** Place at **`y: 1396–1524`** centered (`x = 540`), max 2 lines, `Kalam` bold in a cream `#f6f3ec` pill with `#2b2622` 4px outline. Sync word/phrase display to `words.json`. Hide captions on black `TextCard`s and the quiet end card.

### 5. Motion, Pacing & Scene Rules
- **Hard `<= 8–10s` Scene Cap:** Never hold one static framing for >8–10s. Break each scene into **1.2–2.5s sub-beats** synced to `words.json` word onsets.
- **Staggered Reveals:** Never put all props on screen at `t = 0`. Pop each prop in (`0.25s` spring) right as the narrator mentions it.
- **Camera (`<CamV>`):** Clamp focus `(cx, cy)` and zoom (`1.0–1.35`) so the `1080×1920` frame never reveals black edges. Use **+20–35% scale step-in cuts** (never `<15%`), **`0.7s` hold → `0.25s` snap-zoom**, **`0.25s` whip-pans**, and **live ticking counters** for numbers.
- **4-Layer Scene Dressing (No Blank Walls/Props):**
  1. Far BG (skyline, rafters, shelving, distant street)
  2. Mid Environment (trees, counters, posters, tools)
  3. Hero Metaphor (Physical Metaphor, Living Data Monument, Split-Screen Arena, or Specific Venue — **never** flat 2D bar charts or generic "2 people in an office")
  4. Foreground / Cast Shadows
  - **No Blank Props:** Every paper, card, sign, or clipboard must have a header, stamp, grid, or diagram drawn on it.
- **Black `TextCard` Breathers:** Use 1–2 pure-black cards with `Caveat Brush` cream text revealing word-by-word at `words.json` timestamps.

### 6. Code Organization
Structure `src/scenes/` cleanly so scenes can also be ported back to Remotion if needed:
- `src/scenes/timing.ts` — `words.json` data, scene windows, `TextCard` word timings, `DURATION`.
- `src/scenes/cast.ts` — `<Guy>` character presets.
- `src/scenes/scenes1.tsx`, `scenes2.tsx`, ... — modular scene components `({ f })` returning `null` outside their window.
- `src/scenes/Composition.tsx` — stacks active scenes, `TextCard`s, `<FinishV>`, and burned-in captions.

Now read the user's attached `plan.md`, `words.json`, and `voice.mp3` (if present), and build the complete working app with the Export Video button.
