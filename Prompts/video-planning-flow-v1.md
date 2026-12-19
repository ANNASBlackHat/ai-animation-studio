# 2D Animation Video Planning Flow & Prompt (`v1`)

> **Version:** `v1`  
> **Derived from:** Study & Holdout Verification of `Vy1m4ZXNzpo` (*Why Nvidia Would Fail Without Jensen Huang*) + Isolated Short-Form, Long-Form, and Buildability Smoke Tests.  
> **Skill Reference:** `berita-kartun-by-saiful/SKILL.md` & `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`.

---

## 1. The Complete Flow

### A. Short-Form (45–60s)
1. **Pass 1 — Visual Concept Storyboard:** Translate every beat using the **5 Visual Devices**, enforce the **Max 2-Beat Room Cap**, and lock **1–2 Traveling Symbolic Motifs**.
2. **Pass 2 — Storyboard Detail Guard (Pre-Code):** Upgrade every beat with **4-Layer Scene Dressing**, **2–3 tactile prop details**, **exact character counts**, and **label clearance** before writing any code.
3. **Pass 3 — Mute Test Gate:** Verify the visual column tells the full story without audio.
4. **Build & Still Check:** Scaffold/build in Remotion → run `stills.mjs` + `sheet.py` → inspect stills → render.

### B. Long-Form (8–15 min / 120–200 beats)
1. **Pass 1 — Macro Skeleton (1 prompt):** Split into **5–7 Acts** (~1.5–2.5 min each) with Black Chapter Cards, lock **1–2 Traveling Symbolic Motifs**, and assign **1 distinct Signature Set-Piece Metaphor per Act**. *(Review & approve skeleton before proceeding.)*
2. **Pass 2 — Act-by-Act Beat Planning (Chunked):** Plan **one Act at a time** (~15–25 beats per pass) so late acts (Act 4, Act 5) stay as inventive as Act 1. Allow **Controlled Callbacks** only with visual escalation.
3. **Pass 3 — Storyboard Detail Guard + Mute Test (Per Act):** Run the 4-Layer Dressing, Tactile Prop, Exact Count, and Label Clearance guard on each Act before coding.
4. **Chunked Build & Still Check:** Generate voiceover + word timing (`Langkah 1–2`) → build modular scene files per Act (`scenesAct1.tsx`, `scenesAct2.tsx`, ...) → run `stills.mjs` per Act → render final video.

---

## 2. Copy-Paste Master Prompt (`v1`)

```markdown
You are planning a 2D cartoon explainer video using `berita-kartun-by-saiful/SKILL.md` (`Langkah 3`) and `berita-kartun-by-saiful/reference/VISUAL-CONCEPT-PLANNING.md`.

### Step 1: Pass 1 — Macro Skeleton (For Long-Form, stop after this for review; for Short-Form, continue)
1. Lock **1–2 Traveling Symbolic Motifs** (physical props that reappear and mutate across acts/beats for continuity—never reuse rooms for continuity).
2. If long-form (8–15 min), split into **5–7 Acts** (~1.5–2.5 min each) with Black Chapter Cards and assign **1 distinct Signature Set-Piece Metaphor per Act**.

### Step 2: Pass 2 — Beat-by-Beat Visual Concepts (Plan ONE Act at a time for long-form)
For every beat, ban generic "two characters talking in an office/café" and plain 2D bar charts. Pick from the **5 Visual Devices**:
1. **Physical Metaphor / Machine** (e.g., profit wall bitten out, conveyor belt, seesaw, sunken anchor)
2. **Scale & Perspective Shift** (world map → exterior → room → top-down flat-lay → macro inside screen)
3. **Split-Screen / Contrast Arena** (2–3 competing realities side-by-side)
4. **Living Data / Monument** (towers, staircases, race tracks, museum exhibits instead of flat charts)
5. **Specific Story Venue** (for short 1–2 line dialogue interruptions in a vivid, named place)

Rules:
- **Max 2-Beat Room Cap:** Never stay in the same setting/framing for > 2 consecutive beats.
- **Controlled Callbacks:** Only revisit a location if it visually mutates or escalates.

### Step 3: Storyboard Detail Guard (Mandatory Before Any Code)
Audit and upgrade every beat so the coding AI builds it rich on the first pass:
- **4-Layer Scene Dressing:** Explicitly list **Far BG** (skyline, rafters, shelves) + **Mid Environment** (pipes, trees, posters, crates) + **Hero Metaphor** + **Foreground / Shadow** (cast shadows, rubble, wave foam). No blank walls or plain gradient skies.
- **Tactile Prop Details:** Specify 2–3 secondary details per hero prop (e.g., perforated film strip, brick cracks, rivets, wood grain).
- **Exact Counts & Scale:** Match visual counts to the script (e.g., "13 people" = 2 hero founders + 11 background silhouettes).
- **Label Clearance:** State where each sign/label sits relative to `<Guy>` heads so nothing overlaps.

### Step 4: Mute Test Gate
Read only the visual column without narration and confirm:
- [ ] A muted viewer can follow the argument and feel visual escalation.
- [ ] Zero stretches of > 2 consecutive beats in the same room.
- [ ] Every key stat/claim uses a Metaphor, Monument, or Split-Screen.
- [ ] At least 1 Traveling Symbolic Motif carries across the video.
```
