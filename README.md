# AI Cartoon Studio — 2D SVG Video Pipeline (Remotion)

A reproducible pipeline for producing **2D SVG cartoon** explainer and documentary
videos in [Remotion](https://remotion.dev): a shared starter kit, shot-by-shot
production specs, Gemini TTS narration with word-level alignment, generated
synthwave music beds, and a per-chapter delegated build workflow. Everything in
this repo was built by having an AI coding agent follow the docs below chapter by
chapter — so it documents the *process*, not just the output.

## Showcase

Sample render from the pipeline — **Uniq CRM**, a ~77 s product explainer (1080p, 60 fps):

<p align="center">
  <img alt="Uniq CRM — 2D SVG cartoon product explainer" src="projects/4.uniq-crm/out/final.mp4" width="880" />
</p>

> Committed as a real file so it plays inline on GitHub. The full 10-minute
> horror-documentary built this session (**The Saturday Museum**) is *not*
> committed (its 128 MB output is git-ignored) — see the project index for the recipe.

## What's inside

- **The 5-pillar style spec** — study notes distilled from *Paper Billions*:
  script pattern, art/prop style, editing pace, camera framing, audio design.
- **Shared starter kit** — `guy.tsx` (character rig), `kit.tsx` (camera /
  parallax / color-grade / text-card / whip-pan), SFX library, and render scripts.
- **7 example projects** (index below), each a self-contained Remotion sub-project
  with its shot-by-shot spec and (where kept) source.
- **Scripts** — Gemini TTS (`tts-gemini.mjs`), word alignment (`vo-to-words.mjs`),
  synthwave bed generation (`kartun-bed.mjs`, `museum-bed.mjs`), contact-sheet
  stills (`stills.mjs` / `frame-stills.mjs`), and the macOS 13 render workaround.

## Project index

| # | Project | Type | Notes |
|---|---------|------|-------|
| 1 | [lost-in-the-woods](projects/1.lostinwood/) | horror-documentary | Cold open + 5 survival rules; the original template |
| 2 | [microservices test](projects/2.test-benchmark/ · [v2](projects/2.test-benchmark-v2/) · [v3](projects/2.test-benchmark-v3/)) | explainer | Benchmarks of the pipeline across 3 iterations |
| 3 | [flight lands early](projects/3.flight-lands-early/) | explainer | Single-topic, ~90 s |
| 4 | [Uniq CRM](projects/4.uniq-crm/) | product explainer | **The sample above** (~77 s) |
| 5 | [Uniq HR](projects/5.uniq-hr/) | product explainer | Two-mode music-bed demo |
| 6 | [water & earth](projects/6.water-earth/) | explainer | 16:9 + 9:16 |
| 7 | [The Saturday Museum](projects/7.museum/) | horror-documentary | **10 min, 7 chapters** — this session's build; output git-ignored, recipe kept |

The shared recipe lives in [`berita-kartun-by-saiful/`](berita-kartun-by-saiful/)
(kit + SFX) and [`reference/paper-billions-yB0ZCC9-gfw/`](reference/paper-billions-yB0ZCC9-gfw/)
(the 5 study notes).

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

## 2. macOS 13 (Ventura) Remotion Render Setup

Remotion `4.0.548`'s bundled `ffmpeg` targets macOS 15 (`_AVCaptureDeviceTypeContinuityCamera` crash → `write EPIPE`), and Chromium's default GPU compositor can produce 2×3/3×3 tile glitches on animated SVGs. Use these three fixes in every project:

1. **`remotion.config.ts`:**
   - Set `Config.setBrowserExecutable("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")`
   - Set `Config.setChromiumOpenGlRenderer("swiftshader")`
2. **`scripts/bin/` wrapper:** Symlink `/usr/local/bin/ffprobe` and wrap `/usr/local/bin/ffmpeg` (mapping `libfdk_aac` → `aac` and dropping `-cutoff`), then render with:
   ```sh
   BIN_DIR="$(cd "$(dirname "$0")/bin" && pwd)"
   npx remotion render <CompId> out/test.mp4 --binaries-directory="$BIN_DIR" --concurrency=1 --timeout=60000
   ```
   Working example: [projects/2.test-benchmark-v3/scripts/render.sh](projects/2.test-benchmark-v3/scripts/render.sh)
3. **`scripts/stills.mjs`:** Pass `browserExecutable` to `selectComposition` and `renderStill` (see [projects/2.test-benchmark-v3/scripts/stills.mjs](projects/2.test-benchmark-v3/scripts/stills.mjs)).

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

**Do not build a 10-minute video in one pass.** At Paper Billions' pace (`~1.3–1.7s` per beat), 10 minutes requires `350–450` shots. Build it in **Master Spine → Per-Chapter (`60–90s`) Batches**:

### Step A — Batch 0: Master Blueprint & Shared Kit (Whole 10 Min)

Lock cross-chapter callbacks, recurring characters, full audio, and shared sets/props once up front:

```text
Read all 5 study notes in reference/paper-billions-yB0ZCC9-gfw/ and berita-kartun-by-saiful/.

For this 10-minute video in projects/<PROJECT_FOLDER> on "<TOPIC>", execute ONLY Batch 0:
1. Write PLAN.md containing the complete ~1,500–1,650 word script divided into 60–90s chapters (Cold Open + Act 1..N), locking the verbatim Hook->Finale callback, recurring characters, and central metaphor callbacks across chapters.
2. Generate the full multi-voice VO (<ElevenLabs / Gemini TTS / Piper>), words.json, and filtered two-mode music beds (bed_main.wav + bed_calm.wav).
3. Build the shared visual kit (kit.tsx, guy.tsx, cast.ts, sets.tsx, props.tsx) and macOS 13 render setup (swiftshader + scripts/bin/ffmpeg).
Pause after Batch 0 and show me PLAN.md before building any chapters.
```

### Step B — Batch 1..N: Build & Verify One `60–90s` Chapter at a Time

Each chapter lives in its own file (`scenesAct1.tsx`, `scenesAct2.tsx`, …) and gets its own standalone `<Composition>` (`Act1`, `Act2`, …) in `src/Root.tsx` so still inspection and test renders stay fast:

```text
Read study notes 02–05 and projects/<PROJECT_FOLDER>/PLAN.md.
Build ONLY Chapter <N> (scenesAct<N>.tsx) using our shared sets.tsx, props.tsx, kit.tsx, and words.json.
- Keep visual beats <= 1.7s (zero holds > 2.2s) with grounded sets and mutating props.
- Register standalone <Composition id="Act<N>" ... /> in src/Root.tsx.
- Run stills.mjs + sheet.py, inspect every frame for overlaps or zoom clipping, fix any issues, and render out/act<N>.mp4 (--concurrency=1).
```

### Step C — Final Assembly & Mastering

1. Register/wire the combined `FullVideo` `<Composition>` in `src/Root.tsx` (or concatenate verified chapter MP4s) and render `out/final_raw.mp4`.
2. Master audio to YouTube spec:
   ```sh
   ffmpeg -i out/final_raw.mp4 -c:v copy -af "loudnorm=I=-14:TP=-2.2:LRA=3:linear=true" -c:a aac -b:a 192k out/final.mp4
   ```
3. Run a frame-diff scan (`MAD >= 15`) to confirm zero compositor glitches.
