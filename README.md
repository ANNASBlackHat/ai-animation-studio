# AI Cartoon Studio — 2D SVG Video Pipeline (Remotion)

A reproducible pipeline for producing **2D SVG cartoon** explainer and documentary
videos in [Remotion](https://remotion.dev): a shared starter kit, shot-by-shot
production specs, Gemini TTS narration with word-level alignment, generated
synthwave music beds, and a per-chapter delegated build workflow. Everything in
this repo was built by having an AI coding agent follow the docs below chapter by
chapter — so it documents the *process*, not just the output.

## Showcase

A render from the pipeline — **Uniq CRM**, a ~77 s product explainer (1080p, 60 fps).
The full 10-minute horror-documentary (**The Saturday Museum**) and other builds
are hosted on YouTube; this repo keeps the reusable recipe, not the video files.

<p align="center">
  <iframe width="880" height="495" src="https://www.youtube.com/embed/ujXTOGUPveg" title="Uniq CRM — 2D SVG cartoon product explainer" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</p>

## What's inside

- **The 5-pillar style spec** — study notes distilled from *Paper Billions*:
  script pattern, art/prop style, editing pace, camera framing, audio design
  ([`reference/paper-billions-yB0ZCC9-gfw/`](reference/paper-billions-yB0ZCC9-gfw/)).
- **Zero-shot multi-voice TTS (`tts/`)** — [`tts/generate.py`](tts/generate.py)
  with reference voices in [`tts/en/`](tts/en/) (`narrator`, `maya`, `troy`,
  `specialist`) via [OmniVoice](https://github.com/k2-fsa/OmniVoice), runnable
  locally or offloaded to a Google Colab GPU (`--colab --gpu T4`).
- **The shared starter kit** ([`berita-kartun-by-saiful/`](berita-kartun-by-saiful/)) —
  Remotion templates, the `guy.tsx` character rig, `kit.tsx` (camera / parallax /
  color-grade / text-card / whip-pan), the SFX library, and the build scripts:
  synthwave bed generation (`kartun-bed.mjs`), frame stills + contact sheets
  (`stills.mjs`, `sheet.py`), word-level transcription (`transcribe.mjs` /
  `transcribe-local.mjs`), and ElevenLabs TTS (`tts-elevenlabs.mjs`).
- **The playbook** (below) — prompt templates for short + long videos, `instabox`
  cloud Linux rendering (recommended over macOS 13), and post-render glitch scans.
- **The output videos** — hosted on YouTube (e.g. the Uniq CRM sample above).
  This repo intentionally keeps only the reusable recipe, not the per-project
  builds or their MP4s.

---

# The Playbook

## 1. Study Notes (The 5-Pillar Spec)

Point any AI builder at these 5 files before planning or coding:

1. [01-script-pattern-study.md](reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md) — 64/36 narration-to-dialogue split, 10s breathing rule, 6 dialogue triggers, verbatim Hook→Finale echo, 60s micro-compression rules.
2. [02-art-prop-style-study.md](reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md) — 4-layer depth stack, `swiftshader` + no CSS `filter: blur()` inside `<Cam>`, `hair="bob"` fix, gradients/rims, zoom-safe margins, silent-narrator props.
3. [03-editing-pace-animation-study.md](reference/paper-billions-yB0ZCC9-gfw/03-editing-pace-animation-study.md) — `~1.2–1.7s` visual beat cadence, staggered `0.25s` micro-pops, ticking counters, dual-scene `WhipPan`, `words.json` lip-sync, zero-glitch scan.
4. [04-camera-framing-study.md](reference/paper-billions-yB0ZCC9-gfw/04-camera-framing-study.md) — `6–8f` `snapIn` sub-windows, `2.5D` multi-layer parallax (including floor), zoom safe-box math (`z=1.6x → x:360..1560, y:202..878`), OTS silhouettes, 2D rack-focus.
5. [05-audio-sound-design-study.md](reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md) — `-14 LUFS` / `TP <= -2.0 dBFS`, `kartun-bed.mjs` `lowpass=f=2400` fix + two-mode bed, `-12 to -15 dB` ducking, clean robot comb EQ, `0.35–0.6s` silence-drop clearance.

---

## 2. Rendering Setup: Cloud Linux (`instabox`, Recommended) vs. macOS 13

**Prefer `instabox` (cloud Linux) for rendering.** On macOS 13 (Ventura), Remotion `4.0.548`'s bundled `ffmpeg` crashes (`_AVCaptureDeviceTypeContinuityCamera` → `write EPIPE`), and even with `swiftshader`, macOS system Chrome can still produce random **1-frame partial grey tile-paint glitches** on animated SVGs. Linux `chrome-headless-shell` on `instabox` renders **4–5× faster** (`--concurrency=4`) with **0 tile-paint glitches**:

- Push the project (`src/`, `public/`, `package.json`, `tsconfig.json`) once, strip `@remotion/compositor-darwin-x64` from `package.json` on the Linux box, and run `npm install`.
- For each subsequent chapter, only push `src/` (~60–80 KB), pass `--timeout 600` to `instabox exec`, render stills + mastered `Act<N>.mp4` on the box, pull `out/Act<N>.mp4`, and `instabox suspend <box>` when idle.

If rendering locally on **macOS 13 (Ventura)**, use these three workarounds (and always run the Step C `MAD` blink scan afterward):

1. **`remotion.config.ts`:**
   - Set `Config.setBrowserExecutable("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")`
   - Set `Config.setChromiumOpenGlRenderer("swiftshader")`
2. **`scripts/bin/` wrapper:** Symlink `/usr/local/bin/ffprobe` and wrap `/usr/local/bin/ffmpeg` (mapping `libfdk_aac` → `aac` and dropping `-cutoff`), then render with:
   ```sh
   BIN_DIR="$(cd "$(dirname "$0")/bin" && pwd)"
   npx remotion render <CompId> out/test.mp4 --binaries-directory="$BIN_DIR" --concurrency=1 --timeout=60000
   ```
    Working example: the shared kit's [scripts/](berita-kartun-by-saiful/scripts/)
    ships the `stills.mjs` / `sheet.py` contact-sheet tooling; each project adds a
    `scripts/bin/ffmpeg` wrapper + `render.sh` for this command.
 3. **`scripts/stills.mjs`:** Pass `browserExecutable` to `selectComposition` and `renderStill` (see [berita-kartun-by-saiful/scripts/stills.mjs](berita-kartun-by-saiful/scripts/stills.mjs)).

---

## 3. Prompt Template: Short Video (45–90 Seconds)

```text
Make a <DURATION, e.g. 60-second> 2D animated explainer video in Remotion inside projects/<PROJECT_FOLDER> on this topic:
"<YOUR TOPIC, SCRIPT, OR ARTICLE LINK>"

Style & Production Playbook (READ ALL 5 NOTES FIRST before planning or coding):
- reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md
- reference/paper-billions-yB0ZCC9-gfw/02-art-prop-style-study.md
- reference/paper-billions-yB0ZCC9-gfw/03-editing-pace-animation-study.md
- reference/paper-billions-yB0ZCC9-gfw/04-camera-framing-study.md
- reference/paper-billions-yB0ZCC9-gfw/05-audio-sound-design-study.md

Base starter kit & tools:
- berita-kartun-by-saiful/ (guy.tsx, kit.tsx, scripts/, assets/sfx/)

Workflow:
Phase 1 (Plan):
1. Read all 5 study notes and write projects/<PROJECT_FOLDER>/PLAN.md with:
   - The full script tagged by [NARR] / [DIAL-2P] / [SELF-TALK] and distinct speaker roles (with verbatim Hook->Finale callback and central metaphor callback).
   - A clause-by-clause visual beat sheet (<= 1.7s per visual beat, no static holds > 2.2s, grounded sets in every scene, mutating props, camera moves, transitions, and SFX).
   - Pause here and show me PLAN.md for quick approval before building.

Phase 2 (Build, Check & Render):
1. Generate multi-voice TTS (<ElevenLabs / Gemini TTS / Piper>), run word alignment (words.json) for lip-sync & TextCard, build a filtered two-mode music bed + cut-synced SFX, and master to -14 LUFS (TP <= -2.0 dBFS).
2. Configure remotion.config.ts with Config.setChromiumOpenGlRenderer("swiftshader") and system Chrome, plus a scripts/bin/ffmpeg wrapper for macOS 13.
3. Implement the composition, inspect preview contact sheets (stills.mjs + sheet.py) to fix any overlaps/margin clipping, render out/final.mp4 (--concurrency=1), and scan rendered frames to verify 0 compositor glitches.
```

---

## 4. Workflow & Prompts: Long Video (~10 Minutes)

**Do not build a 10-minute video in one pass.** At Paper Billions' pace (`~1.3–1.7s` per beat), 10 minutes requires `250–400` shots. Build it in **Master Spine → Shot-by-Shot Specs → Per-Chapter (`60–120s`) Batches → Concatenation**:

### Step A — Batch 0: Master Blueprint, OmniVoice VO & Shared Kit (Whole 10 Min)

Lock cross-chapter callbacks, recurring characters, full audio, and shared sets/props once up front:

```text
Read all 5 study notes in reference/paper-billions-yB0ZCC9-gfw/ and check tts/en/ (narrator, maya, troy, specialist).

For this 10-minute video in projects/<PROJECT_FOLDER> on "<TOPIC>", execute ONLY Batch 0:
1. Write PLAN.md containing the complete ~1,500–1,650 word script divided into 60–90s chapters (Cold Open + Act 1..N), locking the verbatim Hook->Finale callback, recurring characters, and central metaphor callbacks across chapters.
2. Generate the full multi-voice VO using OmniVoice (`tts/generate.py --lang en --manifest ... --colab --gpu T4`, fallback local) + FFmpeg post-processing (`gen-audio.mjs` -> `voice.mp3`, `cues.json`, `cues.ts`).
3. Run word-level Whisper alignment (`words.json`, via Colab GPU if available or local `transcribe-local.mjs` fallback).
4. Generate filtered two-mode music beds (`bed_main.wav` + `bed_calm.wav`) sized to `VOICE_DUR + 30s` AFTER `voice.mp3` finishes (OmniVoice runs ~130–145 WPM, so ~1,500 words ≈ 11–12 min).
5. Build the **core** shared visual kit (`kit.tsx`, `guy.tsx`, `cast.ts`, `props.tsx` including `DeskFlatLay`, and a **richly furnished** Home-Base set in `sets.tsx`—desks, shelves, monitors, not an empty wall with 2 grey windows) and render setup (`swiftshader` + `scripts/bin/ffmpeg`).
Pause after Batch 0 and show me PLAN.md before building any chapters.
```

### Step A.5 — Per-Chapter Shot-by-Shot Production Specs

After `PLAN.md` and `cues.json` are approved, generate a `shot-by-shot-production/` folder with one `.md` file per chapter (`0.cold-open.md`, `1.act-1.md`, …) snapped to the **exact timestamps in `cues.json`**, specifying camera moves, `2.5D` parallax, `WhipPan`, `MangaSpeedlines`, `OtsShoulder`, `TornPaperDivider`, `2D Rack-Focus` (no CSS `filter: blur()`), SFX, and `bed_main`/`bed_calm` switches.
- **Visual-Variety Gate in Specs:** Enforce that no chapter uses the Home-Base Set for `>2` consecutive beats or `>30%` of shots (never wrap unrelated metaphors inside the Home-Base Set just by swapping a `wallSign` pill), and require each chapter to include **1–2 bespoke chapter environments**, **≥1 Top-Down `DeskFlatLay`**, **≥1 True Macro (`2.5x+`)**, and **asymmetric/OTS framing**.

### Step B — Batch 1..N: Build, Verify & Render One Chapter at a Time

Each chapter lives in its own files (`act<N>Timing.ts`, `scenesAct<N>.tsx`, `Act<N>.tsx`) and gets its own standalone `<Composition id="Act<N>" ... />` in `src/Root.tsx`:

```text
Read study notes 02–05, projects/<PROJECT_FOLDER>/PLAN.md, and shot-by-shot-production/<N>.act-<N>.md.
Build ONLY Chapter <N> (`act<N>Timing.ts`, `scenesAct<N>.tsx`, `Act<N>.tsx`, plus `setsAct<N>.tsx` for 1–2 bespoke chapter/metaphor sets) using our shared `sets.tsx`, `props.tsx`, `kit.tsx`, and `words.json`.
- Always pass a unique `id` prop on every `<Guy>` (e.g. `id="maya"`, `id="troy"`) when two characters share an `<svg>` `<Stage>`, so gradient IDs never collide.
- Keep visual beats <= 2.2s with mutating props and `words.json` lip-sync, and **rotate visual archetypes**: never repeat the Home-Base Set `>2` shots in a row or wrap diagrams/metaphors inside it with a swapped `wallSign` pill; include at least 1 Top-Down `DeskFlatLay`, 1 True Macro (`2.5x+`), and 1 bespoke set from `setsAct<N>.tsx`.
- Register standalone `<Composition id="Act<N>" ... />` in `src/Root.tsx`.
- Push `src/` to our `instabox` Linux sandbox (preferred over local macOS Chrome to avoid tile-paint glitches), render 6+ preview stills -> inspect `act<N>_sheet.jpg` for overlaps/clipping, then render `out/Act<N>_raw.mp4` (`--concurrency=4`, `--timeout 600`), master to `-14 LUFS` (`TP <= -2.2 dBFS`), and pull `out/Act<N>.mp4`.
```

### Step C — Final Assembly & Glitch Verification

1. Concatenate the verified, mastered chapter MP4s:
   ```sh
   ffmpeg -f concat -safe 0 -i out/concat.txt -c copy out/FullVideo.mp4
   ```
   (Or if rendering a combined `FullVideo` `<Composition>` raw, run `loudnorm=I=-14:TP=-2.2:LRA=3:linear=true` afterward.)
2. Run a 60 fps frame-diff scan (`MAD > 20` 1-frame spikes where `prev < 4` and `next > 20`) across every rendered MP4 to confirm **0 compositor tile-paint glitches** (only intentional `MangaSpeedlines` / `WhipPan` cuts should spike). Suspend the `instabox` box when finished.
