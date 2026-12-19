# Full End-to-End 2D Animation Video Flow & Prompt (`v2`)

> **Version:** `v2` (Upgrades `v1` with Script Pacing, Multi-Speaker VO/`omnivoice-tts`, and Full Production Execution).  
> **Primary Visual & Build Skill:** `berita-kartun-by-saiful/SKILL.md` & `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`  
> **Multi-Speaker TTS Skill:** `.agents/skills/omnivoice-tts/SKILL.md` (`tts/generate.py`)  
> **Execution Benchmarks (Optional):** `reference/paper-billions-yB0ZCC9-gfw/01`–`05-*.md`

---

## 1. End-to-End Pipeline Overview

| Stage | Short-Form (45–60s) | Long-Form (8–15 min) |
|---|---|---|
| **1. Script** | Use user script, or write with ~64% narration / ~36% dialogue (`01-script-pattern-study.md`). | Same, structured into 5–7 Acts. |
| **2. Visual Plan** | Pass 1 Storyboard → Storyboard Detail Guard → Mute Test. | Pass 1 Macro Skeleton *(user sign-off)* → Pass 2 + Detail Guard + Mute Test **one Act at a time**. |
| **3. VO & Timing** | **Mode A:** User VO + transcript · **Mode B:** `omnivoice-tts` (`cues.json`) + Whisper `words.json`. | Same (tag speakers per Act/cue). |
| **4. Build & Verify** | Build scenes → `stills.mjs` + `sheet.py` → inspect stills → render. | Build modular files per Act (`scenesAct1.tsx`…) → `stills.mjs` per Act → render. |

---

## 2. Copy-Paste Master Prompt (`v2` — Full End-to-End)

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

### Stage 2: Visual Concept, Storyboard & Detail Guard
- **Long-form (8–15 min):** First output **Pass 1 (Macro Skeleton)**: 5–7 Acts with Black Chapter Cards, **1–2 Traveling Symbolic Motifs**, and **1 distinct Signature Set-Piece Metaphor per Act**. Stop for user sign-off, then run Pass 2 + Detail Guard **one Act at a time**.
- **Short-form (45–60s):** Run Pass 1 + Detail Guard directly.
- **Visual Rules:** Ban generic "two characters in an office/café" and flat 2D bar charts. Pick from the **5 Visual Devices** (Physical Metaphor/Machine, Scale & Perspective Shift, Split-Screen/Contrast Arena, Living Data/Monument, Specific Story Venue). Enforce **Max 2-Beat Room Cap** and **Controlled Callbacks** (only with visual escalation).
- **Storyboard Detail Guard (Mandatory Before VO/Code):** Upgrade every beat with:
  1. **4-Layer Scene Dressing:** Far BG + Mid Environment + Hero Metaphor + Foreground/Shadow (no blank walls or plain gradient skies).
  2. **Tactile Prop Details:** 2–3 secondary details per hero prop.
  3. **Exact Counts & Scale:** Match visual counts to script numbers (e.g., 13 people = 2 hero + 11 silhouettes).
  4. **Label Clearance:** Place signs/labels clear of `<Guy>` heads.
- **Mute Test Gate:** Verify the visual column alone conveys the argument and escalation.

### Stage 3: Multi-Speaker VO & Word Timing
- **If user provided VO + transcript:** Map storyboard beats onto the exact transcript timestamps.
- **If generating VO:** Build `cues.json` (`[{id, speaker, text}]`) using `tts/id/` or `tts/en/` speakers, run `tts/generate.py` (local or `--colab`), post-process & concatenate into `voice.wav`, and run Whisper to emit `words.json` (`timing.ts`).

### Stage 4: Chunked Remotion Build & Still-Frame Verification
- Build scenes in Remotion (`Langkah 4`), modularized per Act for long-form (`scenesAct1.tsx`, `scenesAct2.tsx`…), applying camera (`04-camera-framing-study.md`), pace (`03`), and SFX/bed mix (`05`).
- Run `node scripts/stills.mjs` + `python3 scripts/sheet.py` (`Langkah 5`) on key beats (per Act for long-form) and visually inspect every contact sheet before final render (`Langkah 6`).
```
