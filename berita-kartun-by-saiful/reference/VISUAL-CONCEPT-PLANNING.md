# Visual Concept & Storyboard Planning (Upgraded from `Vy1m4ZXNzpo`)

> **Core Principle:** Never turn a narration sentence into "two characters standing in an office/café" or a generic bar chart. Translate every abstract claim into a **physical visual metaphor, scale shift, or specific world**.

---

## 1. The 5 Visual Devices (Pick One per Beat — Never Default to Generic Rooms)

When planning a beat, ask: *"If the audio were muted, what physical image makes this sentence instantly obvious and memorable?"*

1. **Physical Metaphor / Machine (Best for abstract mechanisms & stakes)**
   - Turn numbers, risks, or business models into physical objects obeying physics.
   - *Examples from `Vy1m4ZXNzpo`:*
     - "Eating our margins" → Green profit-grid wall with a literal bite/chunk missing (`CUDA`).
     - "60 people reporting to 1 man" → Office tower vs. 60-spoke bicycle wheel with a rocket strapped to it.
     - "Holding the industry up" → Stone arch of companies with one man as the keystone.
     - "Betting your retirement on one man" → A beach-chair seesaw balanced on a tiny fulcrum.
     - "Intel slipped" → Crumbling blue Lego staircase vs. rising green staircase.
     - "Operator vs. bet-maker" → Smooth conveyor-belt museum vs. dice/betting machine.

2. **Scale & Perspective Shift (Best for transitions & revealing hidden truth)**
   - Jump between macro, human, top-down, and micro/inside-screen scales:
     - **World / Map** (flight arc, globe) → **Exterior / Architecture** (diner at night, Capitol with gift bow) → **Room / Stage** → **Top-Down Flat-Lay** (napkin sketch, 401k statement) → **Macro Object / Inside Screen** (Zoom grid, stock ticker, magnifying glass).

3. **Split-Screen / Contrast Arena (Best for comparisons, Wall Street splits, before/after)**
   - Put two or three competing ideas side-by-side in the same frame instead of sequential slides.
   - *Examples:* `$300` (green spotlight) vs `$225` (red spotlight + `$2T` chasm); 3-way Wall Street split (report card | dinner table | ripped price tag); boxing ring for CEO candidates.

4. **Living Data / Monument (Best for big numbers — ban boring bar charts)**
   - Never draw a plain 2D bar chart in an empty room. Make data a **physical monument or environment**:
     - A skyscraper-tall stack of green chips vs. a 2013 shack.
     - A museum velvet-rope exhibit for a `$2T` jacket.
     - A race track with a measuring tape (`40 points behind`).
     - A 3-step server-room staircase climbing `2026 → 2027 → 2028` with a telescope looking at `2027`.

5. **Specific Story Venue (Best for 1–2 line dialogue interruptions)**
   - Place characters *inside* a vivid, specific location tied to the beat—never a generic office:
     - 1993 night diner, Japanese tatami/office, stormy ocean lifeboat, 2012 Toronto lecture hall, 3-Michelin-star kitchen vs. fast-food burger belt, Congress witness desk, `ON AIR` podcast studio.

---

## 2. Continuity Without Camping (The 3 Hard Rules)

1. **Max 2-Beat Room Cap:** Never stay in the exact same room/framing for more than **2 consecutive beats (~4–5s)**. If a topic lasts longer, change the **scale** (wide → top-down → macro), **venue**, or **visual metaphor**.
2. **Motif Continuity, Not Location Continuity:** Do **not** reuse the same office/room just for continuity. Instead, carry **1–2 recurring symbolic props** across completely different worlds (e.g., Jensen's empty leather jacket appearing in the boardroom, museum exhibit, Oval Office, ship's helm, and `TUESDAY` desk).
3. **Transition Bridges:** Link contrasting worlds with a **visual handoff** (zoom into a monitor/paper, whip-pan, prop morph, or a brief black kinetic text card for a sharp beat reset).

---

## 3. Long-Form Architecture (8–15 Minutes / 120–200 Beats)

Short-form (45–60s) fits in one flat table. Long-form **must never** be planned in a single 150-row table—quality collapses mid-way and pacing turns chaotic. Use a **3-Pass Flow**:

### Pass 1: Macro Skeleton & Traveling Motifs (Whole Video)
1. **Split into 5–7 Acts (~1.5–2.5 min each)** separated by **Black Chapter Cards** (short 3–6 word titles).
2. **Lock 1–2 Traveling Symbolic Motifs** for the entire video (e.g., an empty leather jacket + a `30-Day` calendar) that reappear across different acts to create continuity.
3. **Assign 1 Signature Set-Piece Metaphor per Act** so every act has its own visual world (never two acts sharing the same central metaphor).

### Pass 2: Act-by-Act Beat Planning (1 Act at a Time)
Plan **one Act per pass** (~15–25 beats) so late acts (Act 4, Act 5) get the same creative depth as Act 1. Alternate between:
- **Signature Metaphor / Monument Beats** (10–20s visualizing the act's core mechanism or big number),
- **Short Dialogue Interruptions** (5–10s in a *specific* venue tied to that beat),
- **Scale Shifts & Black Text-Card Resets** every ~20–30s so the viewer gets rhythmic breathers.

### Pass 3: Controlled Callbacks (Only With Escalation)
- Revisiting a location within or across acts is allowed **only** as a deliberate callback where the scene **mutates or escalates** (e.g., returning to the `401(k)` kitchen with a newspaper, or returning to the `TUESDAY` desk with an empty glowing jacket).

---

## 4. Storyboard Detail Guard (Pre-Code Upgrade)

Before writing any Remotion code, run a **Storyboard Guard** pass on every beat so the coder never falls back to empty gradients or basic rectangles. Every beat must explicitly specify:

1. **4-Layer Scene Dressing (No Blank Walls/Skies):**
   - **Far BG:** skyline, mountains, factory rafters, shelving, or distant cityscape.
   - **Mid Environment:** pipes, trees, posters, tools, crates, or architectural details.
   - **Hero Metaphor:** the central visual device.
   - **Foreground / Shadow:** cast shadows under monuments/characters, floor tiles, railings, or foreground silhouettes.
2. **Tactile Prop Details (2–3 Secondary Details per Hero Prop):**
   - E.g., perforated film strip spilling out of a `36 EXP` canister; brick lines + rubble around a cracking factory; wave foam + rain streaks in a storm; garage shelves + toolboxes.
3. **Exact Counts & Scale Contrast:**
   - Never write "13 employees" in text while drawing 2 characters—specify exact counts (e.g., *2 hero founders + 11 silhouettes*). Specify low-angle or skyline scale cues for monuments.
4. **Label Clearance:**
   - State where signs/labels sit relative to `<Guy>` heads so text never collides with characters.

---

## 5. Motion & Pacing Guard (No 8-Second Static Tableaus)

A rich scene still feels boring if it sits unchanged for 6–10 seconds with all props visible from frame 0. Keep motion **smooth (30fps) and rhythmic—never jittery**:

1. **Clause-Level Sub-Beats (`1.2s–2.5s` per visual event):**
   - Never let an 8–12s beat play as 1 single slow zoom/pan. Keep the **same world** for 6–10s, but break it into **3–5 sub-beats (`1.2s–2.5s` each)** synced to VO clauses (~3–5 words).
2. **Staggered Reveals (Never Everything at `t = 0`):**
   - Props, listed items (e.g., Phone → Big Ben → GPS), and counters pop in **one by one (`0.20–0.30s` spring pop)** as the narrator names them—never all sitting on screen at frame 0.
3. **Smooth Camera Choreography (No `<15%` Jump-Cuts):**
   - **+20–35% Scale Step-Ins** (wide → medium → tight) on dialogue or reveals.
   - **Hold-Then-Snap:** Hold clean `~0.7s` to read, then fire a **0.25s (`6–8f`) ease-in snap-zoom** on keywords.
   - **0.25s Whip-Pans** between locations, **Live Ticking Counters** on numbers, and **1.5–2s Black `TextCard` breathers** to reset pacing.

---

## 6. Pre-Code Gate: The "Mute Test"

Before writing any Remotion/scene code, read **only** the visual column of your storyboard:
- [ ] Can a muted viewer follow the argument and feel visual escalation?
- [ ] Are there zero stretches of `> 2` consecutive beats in the same room?
- [ ] Is every key number/claim visualized via a **Physical Metaphor, Monument, or Split-Screen** rather than plain text or a generic bar chart?
- [ ] Does at least **1 recurring symbolic motif** travel across acts?
