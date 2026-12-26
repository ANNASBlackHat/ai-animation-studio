# Full End-to-End 2D Animation Video Flow & Prompt (`v3`)

> **Version:** `v3` (Upgrades `v2` with the **Motion & Pacing Guard** — eliminating 8–12s static tableaus via clause-level sub-beats, staggered reveals, and smooth 30fps camera choreography).  
> **Primary Visual & Build Skill:** `berita-kartun-by-saiful/SKILL.md` & `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`  
> **Multi-Speaker TTS Skill:** `.agents/skills/omnivoice-tts/SKILL.md` (`tts/generate.py`)  
> **Execution Benchmarks:** `reference/paper-billions-yB0ZCC9-gfw/01`–`05-*.md`

---

## 1. End-to-End Pipeline Overview

| Stage | Short-Form (45–60s) | Long-Form (8–15 min) |
|---|---|---|
| **1. Script** | Use user script, or write with ~64% narration / ~36% dialogue (`01-script-pattern-study.md`). | Same, structured into 5–7 Acts. |
| **2. Visual Plan** | Pass 1 Storyboard → Detail Guard → **Motion & Pacing Guard** → Mute Test. | Pass 1 Macro Skeleton *(user sign-off)* → Pass 2 + Detail Guard + **Motion & Pacing Guard** + Mute Test **one Act at a time**. |
| **3. VO & Timing** | **Mode A:** User VO + transcript · **Mode B:** `omnivoice-tts` (`cues.json`) + Whisper `words.json`. | Same (tag speakers per Act/cue). |
| **4. Build & Verify** | Build scenes (`1.2–2.5s` sub-beats) → `stills.mjs` + `sheet.py` → inspect stills → render. | Build modular files per Act (`scenesAct1.tsx`…) → `stills.mjs` per Act → render. |

---

## 2. Copy-Paste Master Prompt (`v3` — Full End-to-End)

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
  2. **Tactile Prop Details:** 2–3 secondary details per hero prop.
  3. **Exact Counts & Scale:** Match visual counts to script numbers (e.g., 13 people = 2 hero + 11 silhouettes).
  4. **Label Clearance:** Place signs/labels clear of `<Guy>` heads.
- **Guard 2 — Motion & Pacing Guard (Mandatory — No 8s Static Tableaus):**
  1. **Clause-Level Sub-Beats (`1.2–2.5s`):** Never let an 8–12s beat play as 1 slow zoom/pan. Keep the same world for 6–10s, but specify **3–5 sub-beats (`1.2–2.5s` each)** synced to VO clauses (~3–5 words).
  2. **Staggered Reveals:** Never put all props on screen at `t=0`. Specify exact pop-in order (`0.20–0.30s` spring pops) as the narrator names each item.
  3. **Smooth 30fps Camera Choreography:** Use **+20–35% Scale Step-In Cuts** (never `<15%` jump-cuts), **Hold-Then-Snap (`0.7s` hold → `0.25s` snap-zoom)**, **0.25s Whip-Pans**, **Live Ticking Counters**, and **1.5–2s Black `TextCard` breathers**.
- **Mute Test Gate:** Verify the visual column alone conveys the argument, escalation, and rhythmic motion.

### Stage 3: Multi-Speaker VO & Word Timing
- **If user provided VO + transcript:** Map storyboard beats & sub-beats onto the exact transcript timestamps.
- **If generating VO:** Build `cues.json` (`[{id, speaker, text}]`) using `tts/id/` or `tts/en/` speakers, run `tts/generate.py` (local or `--colab`), post-process & concatenate into `voice.wav`, and run Whisper to emit `words.json` (`timing.ts`).

### Stage 4: Chunked Remotion Build & Still-Frame Verification
- Build scenes in Remotion (`Langkah 4`), modularized per Act for long-form (`scenesAct1.tsx`, `scenesAct2.tsx`…), implementing every sub-beat, staggered pop, step-in cut, snap-zoom, and SFX (`05-audio-sound-design-study.md`).
- Run `node scripts/stills.mjs` + `python3 scripts/sheet.py` (`Langkah 5`) on key beats (per Act for long-form) and visually inspect every contact sheet before final render (`Langkah 6`).
```
