# Full End-to-End 2D Animation Video Flow & Prompt (`v4`)

> **Version:** `v4` (Upgrades `v3` with lessons from the 9-minute `three-body-problem` run: `<= 8–10s` hard scene cap, Colab Whisper before Stage 4, clean worker workspace, dense SFX, `30fps` long-form default, and stricter still/audio verification).  
> **Primary Visual & Build Skill:** `berita-kartun-by-saiful/SKILL.md` & `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`  
> **Multi-Speaker TTS Skill:** `.agents/skills/omnivoice-tts/SKILL.md` (`tts/generate.py`)  
> **Execution Benchmarks:** `reference/paper-billions-yB0ZCC9-gfw/01`–`05-*.md`

---

## 1. End-to-End Pipeline Overview

| Stage | Short-Form (45–60s) | Long-Form (8–15 min) |
|---|---|---|
| **1. Script** | Use user script, or write with ~64% narration / ~36% dialogue (`01-script-pattern-study.md`). | Same, structured into 5–7 Acts. |
| **2. Visual Plan** | Pass 1 Storyboard → Detail Guard → Motion & Pacing Guard → Mute Test. | Pass 1 Macro Skeleton *(user sign-off)* → Pass 2 + Detail Guard + Motion & Pacing Guard + Mute Test **one Act at a time**. |
| **3. VO & Timing** | **Mode A:** User VO + transcript · **Mode B:** `omnivoice-tts` + **Whisper (`words.json`) before Stage 4**. | Same—if using Colab for TTS, run **Whisper on the same Colab GPU** (`<1 min`) so exact word timestamps exist before coding. |
| **4. Build & Verify** | Build scenes (`1.2–2.5s` sub-beats) → `stills.mjs` + `sheet.py` → inspect stills → render. | **Clean unused template files first** → build modular Act files (`<= 8–10s` per `<Cam>` scene) → dense SFX → `stills.mjs` per Act → `30fps` render → post-render spot-check. |

---

## 2. Copy-Paste Master Prompt (`v4` — Full End-to-End)

```markdown
You are producing a 2D cartoon explainer video end-to-end. Read:
1. `berita-kartun-by-saiful/SKILL.md`
2. `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`
3. `.agents/skills/omnivoice-tts/SKILL.md` (if generating voiceovers)
4. `reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md` through `05-audio-sound-design-study.md` (execution benchmarks for script pacing, camera, art, editing pace, and audio mix)

Follow these 4 stages in order—do NOT skip gates:

### Stage 1: Script (Skip if user already provided the final script)
- Target ~64% narration / ~36% character dialogue (`01-script-pattern-study.md`), with short character interruptions every ~10–15s so the narrator never lectures uninterrupted.
- Tag every line by speaker role (e.g., `[NARR]`, `[SPEAKER_A]`, `[SPEAKER_B]`).

### Stage 2: Visual Concept, Storyboard & Guards
- **Long-form (8–15 min):** First output **Pass 1 (Macro Skeleton)**: 5–7 Acts with Black Chapter Cards, **1–2 Traveling Symbolic Motifs**, and **1 distinct Signature Set-Piece Metaphor per Act**. Stop for user sign-off, then run Pass 2 + Guards **one Act at a time**.
- **Short-form (45–60s):** Run Pass 1 + Guards directly.
- **Visual Rules:** Ban generic "two characters in an office/café" and flat 2D bar charts. Pick from the **5 Visual Devices** (Physical Metaphor/Machine, Scale & Perspective Shift, Split-Screen/Contrast Arena, Living Data/Monument, Specific Story Venue). Enforce **Max 2-Beat Room Cap** and **Controlled Callbacks** (only with visual escalation).
- **Guard 1 — Storyboard Detail Guard (Mandatory Before VO/Code):** Upgrade every beat with:
  1. **4-Layer Scene Dressing:** Far BG + Mid Environment + Hero Metaphor + Foreground/Shadow (no blank walls or plain gradient skies).
  2. **Tactile Prop Details & No Blank Props:** 2–3 secondary details per hero prop; never leave foreground scrolls, papers, or boards blank (always draw a diagram, headline, or stamp).
  3. **Exact Counts & Scale:** Match visual counts to script numbers (e.g., 13 people = 2 hero + 11 silhouettes).
  4. **Label Clearance:** Place signs/labels clear of `<Guy>` heads, raised arms, and pointer sticks.
- **Guard 2 — Motion & Pacing Guard (Mandatory — No 8–30s Static Tableaus):**
  1. **Hard `<= 8–10s` Scene Cap & `1.2–2.5s` Sub-Beats:** Never let one `<Cam>` scene run 20–35s. Split long explanations into `<= 8–10s` scenes bridged by hard cuts, `+25%` step-ins, `0.25s` whip-pans, or Black `TextCard`s, with **3–5 sub-beats (`1.2–2.5s` each)** inside each scene.
  2. **Staggered Reveals:** Never put all props on screen at `t=0`. Specify exact pop-in order (`0.20–0.30s` spring pops) as the narrator names each item.
  3. **Smooth 30fps Camera Choreography:** Use **+20–35% Scale Step-In Cuts** (never `<15%` jump-cuts), **Hold-Then-Snap (`0.7s` hold → `0.25s` snap-zoom)**, **0.25s Whip-Pans**, **Live Ticking Counters**, and **1.5–2s Black `TextCard` breathers**.
- **Mute Test Gate:** Verify the visual column alone conveys the argument, escalation, and rhythmic motion.

### Stage 3: Multi-Speaker VO & Word Timing (Must Finish Before Stage 4)
- **If user provided VO + transcript:** Map storyboard beats & sub-beats onto the exact transcript timestamps.
- **If generating VO:** Build `cues.json` (`[{id, speaker, text}]`) using `tts/id/` or `tts/en/` speakers, run `tts/generate.py` (local or `--colab`), post-process & concatenate into `voice.wav`. **If using `--colab`, run Whisper on the same Colab GPU** to emit `words.json` in `<1 min` so exact word timestamps are locked before any scene coding begins.

### Stage 4: Clean Chunked Remotion Build & Verification
- **Clean Workspace First:** Remove unused template files (`BeritaKartun.tsx`, `scenesA.tsx`, `scenesB.tsx`, `sets.tsx`) before coding or spawning parallel Act workers so every worker sees only the active `timing.ts` and `cast.ts`.
- **Build & Audio:** Build modular scenes per Act (`scenesAct1.tsx`, `scenesAct2.tsx`…) synced to `words.json`. Add **dense, cut-synced SFX** (~1 SFX every `2–4s` on pops, stamps, and transitions). Default to **30fps** for long-form (`8–15 min`) unless 60fps is explicitly requested.
- **Strict Still & Post-Render Check:** Run `stills.mjs` + `sheet.py` (`Langkah 5`) per Act; reject any frame with arm/pointer-over-text collisions or blank foreground papers, and re-inspect fixed stills. After rendering the MP4 (`Langkah 6`), spot-check a mid-video audio slice and sample transition frames from the actual `.mp4`.
```
