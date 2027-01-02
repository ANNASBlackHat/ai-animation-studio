# End-to-End 2D Animation Video Flow for Google AI Studio (`aistudio-flow`)

> **Purpose:** Prepare a complete, flat upload bundle (`aistudio-bundle/<slug>/`) so **Google AI Studio (Build)** can generate the interactive 2D cartoon web player and export the video in-browser—using the same planning, pacing, and audio quality standards as `Prompts/video-planning-flow-v4.md`.  
> **Primary Visual & Script References:** `berita-kartun-by-saiful/SKILL.md`, `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`, `reference/paper-billions-yB0ZCC9-gfw/01`–`05-*.md`  
> **Multi-Speaker TTS Skill (Preferred):** `.agents/skills/omnivoice-tts/SKILL.md` (`tts/generate.py`)  
> **AI Studio Builder Skill & Rig:** `Prompts/aistudio-flow/aistudio-video-skill.md` & `Prompts/aistudio-flow/guy.tsx`

---

## 1. Pipeline Overview

| Stage | What Happens | Output |
|---|---|---|
| **1. Script** | Write or adapt script (~64% narration / ~36% dialogue, tagged `[NARR]`, `[SPEAKER_A]`, etc., numbers as spoken words). | Approved script |
| **2. Visual Plan & Guards** | Storyboard (9:16 vertical `1080×1920` or 16:9 `1920×1080`) → **Detail Guard** (4-layer dressing, no blank props, exact counts, label clearance) → **Motion & Pacing Guard** (`<= 8–10s` scene cap, `1.2–2.5s` sub-beats, staggered pops) → **Mute Test**. | `plan.md` |
| **3. VO & Timing** | **Mode A (Preferred — Local/Colab):** `omnivoice-tts` (or ElevenLabs) + FFmpeg post-process + Whisper `words.json` + `kartun-bed.mjs` `bed.wav`. <br> **Mode B (Optional — In AI Studio):** Skip local TTS; AI Studio generates audio via user-provided API key. | `voice.mp3`, `words.json`, `bed.wav` (Mode A) |
| **4. Package AI Studio Bundle** | Copy all deliverables into **one flat folder** `aistudio-bundle/<slug>/` ready to drag-and-drop into Google AI Studio Build. | `aistudio-bundle/<slug>/` |

---

## 2. Copy-Paste Master Prompt (`aistudio-flow`)

```markdown
You are preparing a 2D cartoon explainer video bundle for Google AI Studio (Build). Read:
1. `berita-kartun-by-saiful/SKILL.md`
2. `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`
3. `.agents/skills/omnivoice-tts/SKILL.md` (for local/Colab VO)
4. `reference/paper-billions-yB0ZCC9-gfw/01-script-pattern-study.md` through `05-audio-sound-design-study.md`
5. `Prompts/aistudio-flow/aistudio-video-skill.md`

Follow these 4 stages in order—do NOT skip gates:

### Stage 1: Script (Skip if user already provided the final script)
- Target ~64% narration / ~36% character dialogue (`01-script-pattern-study.md`), with short character interruptions every ~10–15s.
- Tag every line by speaker role (`[NARR]`, `[CUSTOMER]`, `[OWNER]`, etc.) and write numbers as spoken words for clean TTS.

### Stage 2: Visual Concept, Storyboard & Guards
- **Long-form (8–15 min):** Output **Pass 1 (Macro Skeleton)** first (5–7 Acts, 1–2 Traveling Motifs, 1 Signature Metaphor per Act) and stop for user sign-off, then run Pass 2 + Guards one Act at a time.
- **Short-form (45–60s):** Run Pass 1 + Guards directly into `plan.md`.
- **Visual Rules:** Ban generic "two characters in an office/café" and flat 2D bar charts. Use the **5 Visual Devices**, **Max 2-Beat Room Cap**, and **1–2 Traveling Motifs**. For vertical 9:16, enforce safe zones (`y 192–1536`, captions in `y 1396–1524`).
- **Guard 1 — Storyboard Detail Guard:** 4-Layer Scene Dressing (Far BG, Mid, Hero, Foreground/Shadow), 2–3 tactile prop details (no blank papers/cards), exact character/object counts, and label clearance away from `<Guy>` heads/arms.
- **Guard 2 — Motion & Pacing Guard:** Hard `<= 8–10s` scene cap, `1.2–2.5s` sub-beats, staggered pop-ins (`0.20–0.30s`), `+20–35%` step-ins, `0.25s` whip-pans/snap-zooms, live ticking counters, and 1–2 black `TextCard` breathers.
- **Mute Test Gate:** Verify the visual column alone conveys the argument and escalation. Stop for user sign-off before Stage 3.

### Stage 3: Multi-Speaker VO & Word Timing
- **Mode A (Preferred — Local/Colab):** Build `cues.json`, generate per-cue audio (`tts/generate.py` local or `--colab`, or ElevenLabs), post-process & concatenate into `voice.mp3`, run Whisper to lock exact `words.json` (`[{ text, startMs, endMs }]`), and generate `bed.wav` via `berita-kartun-by-saiful/scripts/kartun-bed.mjs`. Verify total runtime fits the target cap.
- **Mode B (Optional — In AI Studio):** If the user explicitly wants TTS generated inside AI Studio using their own API key, skip local audio generation and note the speaker/voice mapping in `plan.md`.

### Stage 4: Package Flat AI Studio Upload Bundle
Create one flat folder `aistudio-bundle/<slug>/` (no nested subfolders) containing:
1. `aistudio-video-skill.md` (copied from `Prompts/aistudio-flow/aistudio-video-skill.md`)
2. `guy.tsx` (copied from `Prompts/aistudio-flow/guy.tsx` — standalone, zero Remotion imports)
3. `plan.md` (the finalized Stage 1 script + Stage 2 storyboard)
4. `voice.mp3` (Mode A)
5. `words.json` (Mode A)
6. `bed.wav` (Mode A, optional music bed)

Report the exact `aistudio-bundle/<slug>/` file list and instruct the user to select all files in that folder, upload them to Google AI Studio (Build), and paste `aistudio-video-skill.md` as the build instruction.
```
