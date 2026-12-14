# Art & Prop Style Study

**Reference Video:** *Why Companies Are Hiring Humans Again* (`Paper Billions`, 15:06, `yB0ZCC9-gfw`)  
**Sampled Visuals:** 253 scene cuts extracted → 197 visually distinct setups (`sheet_1.jpg`, `sheet_2.jpg`, `sheet_overview.jpg`, plus 6 full-res archetype frames).

---

## 1. Visual Telemetry: Paper Billions vs. Project 1 (`LostInWood`)

| Metric | Paper Billions (253 cuts) | Project 1 `LostInWood` (84 stills) | Lesson |
|---|---:|---:|---|
| **Avg Perceived Luminance** | **125.5 / 255** | 45.6 / 255 | Keep base rooms bright/mid-tone (~115–145); reserve darkness for intentional mood/stage shots. |
| **Dark Frames (Lum < 75)** | **18.6%** (47/253) | 91.7% (77/84) | Even Paper Billions' dark stage scenes use bright spotlight cones & glowing screens (`hi_0050.jpg`, `hi_0110.jpg`). |
| **Avg Saturation** | **32.8%** | 31.3% | Both keep backgrounds muted (~30%), so **1–2 saturated focal props** (red `$4,812,330`, green arrow, red flag) pop instantly. |
| **Character DNA** | Round head + bean torso + stick limbs | Round head + bean torso + stick limbs ([guy.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/1.lostinwood/video/src/LostInWood/guy.tsx)) | **Your base character rig already matches!** The visual gap is lighting, depth blur, gradients, and prop variety. |

---

## 2. The 4-Layer Depth Stack (Why Flat 2D Looks Cinematic)

Paper Billions separates almost every interior shot into **4 strict depth planes** (visible clearly in `hi_0210.jpg`, `hi_0695.jpg`, and `hi_0110.jpg`):

1. **Layer 0 — Far Background (Low-contrast, desaturated, zero/thin outlines — NO CSS `filter: blur()`!)**
   - Example: Behind the CEO's glass office wall, you see cubicles, teal `SUPPORT` hanging signs, blurred coworkers, and city windows—soft and muted so your eye never fights the background.
   - *Critical Remotion / Chromium Rule:* **Always set `Config.setChromiumOpenGlRenderer("swiftshader")` in `remotion.config.ts` (and avoid CSS `style={{ filter: "blur(...)" }}` on `<g>` elements inside CSS-transformed `<Cam>` `<div>`s).** On macOS Chromium, the default hardware GPU compositor (`gl = null`) corrupts random frames into **2×3 / 3×3 tiled mosaics** whenever animated CSS `transform` layers combine with CSS `blur()` or SVG `opacity`/`scale` transitions (verified by re-rendering glitch frames `1963` & `2008–2010` with `--gl=swiftshader` → 0 glitches). Additionally, achieve far-background depth cleanly using **pre-softened, low-contrast desaturated vector fills (`opacity: 0.45–0.70`, no dark strokes, plus a semi-transparent `#f3f1eb` glass tint `opacity: 0.35` over the far layer)**.

2. **Layer 1 — Midground Wall / Architecture (sharp, thin 2–3px muted strokes)**
   - Wall calendar (`2026` sailboat with crossed-off red `X`s), potted snake plant, hanging split-flap board (`GOLDMAN SACHS ESTIMATES · PER DAY`), or window blinds.
   - These anchor the room and silently track **time passing** or **topic context**.

3. **Layer 2 — Foreground Hero Stage (razor sharp, bold `#18181b` 3.5–4.5px outlines, `strokeLinejoin="round"`)**
   - Characters, primary desk, laptop, receipts, cash register, robot.
   - **Ground contact shadows:** Every desk, shoe, mug, and robot has a soft dark oval/strip shadow (`rgba(0,0,0,0.22)`) grounding it onto the floor or tabletop.

4. **Layer 3 — Atmospheric Overlay (NO muddy full-screen multiply tint)**
   - In `LostInWood` ([kit.tsx:74-82](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/1.lostinwood/video/src/LostInWood/kit.tsx#L74-L82)), `ColorGrade` applies full-frame `multiply` tints (`rgba(24,58,108,0.22)`), which darkens and flattens whites.
   - Paper Billions keeps whites clean (`#f3f1eb`) and instead adds **directional light**: soft spotlight cones (`hi_0050.jpg`), coffee steam curls, or glowing screen blooms (`hi_0110.jpg`).

---

## 3. Surface Polish: Gradients & Highlights (vs. Flat Fills)

Compare `Guy` in [guy.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/1.lostinwood/video/src/LostInWood/guy.tsx) with Paper Billions (`hi_0110.jpg`, `hi_0210.jpg`, `hi_0695.jpg`):

- **Skin & Heads:** Don't use one flat `skin` hex. Use a subtle **off-center radial gradient** (brighter top-left forehead/cheek, ~12% warmer/darker bottom-right rim) + faint **eyebag/cheek lines** on stressed executives (`hi_0210.jpg`).
- **Furniture & Hardware (Desks, Chairs, Binders, Robots):**
  - Every dark chair, metal laptop, and robot shell uses a **2-stop or 3-stop linear gradient** + a **1–2px light rim highlight** along the top/left edge (`rgba(255,255,255,0.22)`).
  - Example: Look at the CEO's black leather chair (`hi_0210.jpg`) and Dario's armchair (`hi_0110.jpg`)—vertical panel seams + center sheen immediately read as leather/fabric instead of a black blob.
- **Consistent "Rule of 3" Color Discipline per Prop:**
  - Base fill (`#f5f4f0` paper, `#1e3a8a` Goldman binder)
  - 1 shadow/fold tone (`15–20%` darker)
  - 1 focal accent (`#dc2626` red stamp/total, `#16a34a` green growth arrow, `#fbbf24` gold plaque)

---

## 4. Props as "Silent Narrators" (5 Prop Archetypes)

Instead of leaving characters standing in empty rooms, every shot gives the scene **1–3 readable props** that communicate status, time, or cost visually:

1. **Live State / Time Trackers (Mutating Props Across Revisits)**
   - **Robot Chest LED:** `$0.00` (0:10) → `$0.02` (0:13) → `$0.22` (3:50) → `$5.02` (3:57) → `$894.95` (4:19). One prop acts as the entire video's ticking tension clock!
   - **Wall Calendar:** `2026` with red `X`s (`0:10`), `JAN` (`4:44`), `MAY 2025` (`1:55`)—shows time passing without narrator exposition.
   - **Trash Can & Paper Balls:** Starts with 1–2 crumpled papers (`0:10`), overflows as mistakes/costs pile up.
2. **Physicalized Numbers (Turn Stats Into Objects)**
   - `700 support agents` → **2 jumbo jets packed with stick-figure passengers** (`hi_0050.jpg`) alongside a `700 AGENTS' WORK` chat window.
   - `$200/mo heavy user` → **40 stacked buffet plates** towering above the character's head (`t1560.jpg`).
   - `Compute > Employees` → **Physical balance scale / seesaw** on stage (`cut_091`).
   - `Goldman Sachs math` → **Airport-style split-flap board** hanging from the ceiling (`hi_0695.jpg`).
3. **Readable Paper & Print Props (Slightly Tilted `-3°` to `+4°`)**
   - `RECEIPT` with `TOTAL $4,812,330` in red marker, `THE DAILY` newspaper (`AMODEI WARNS: HALF OF ENTRY-LEVEL JOBS`), `AGREEMENT` contract, `PAY STUB: ABOUT $15,000 / YEAR`.
4. **In-World Monitors & UI Pop-outs**
   - Monitor with a physical **red flag popping out of the bezel** when AI usage drops below the dashed red line (`t5450.jpg`); laptop displaying a green upward arrow (`hi_0210.jpg`) or a video call (`cut_141`).
5. **Character Signature / Callback Props**
   - Denise's **potted cactus + cardboard box** (`02:00` when fired → `14:09` when called back), CEO's **steaming coffee mug** + **Newton's cradle**, Dario's **Anthropic sparkle logo badge**.
   - **In-world typography:** Almost all labels (`CEO`, `SUPPORT`, `RECEIPT x2`, `TOKENS $41.20`) use a casual uppercase marker/handwritten font (`CaveatBrush` / `Kalam`-style) so text feels *part of the drawing*, not pasted UI.

---

## 5. The 6 Visual Shot Archetypes (Visual Variety Engine)

Out of 197 distinct setups, the video rotates constantly between **6 framing archetypes** so the viewer never gets fatigued by one side-view room:

1. **Home-Base Set (Side View)** — CEO Office & Support Floor (revisited 12+ times with mutated props).
2. **Top-Down / Flat-Lay Desk Closeup** (`cut_028`, `cut_035`, `cut_053`) — Camera points straight down at paper/receipt/newspaper + coffee mug + phone + keyboard edge. *Zero character rigging needed; super fast to build in SVG!*
3. **Press / Podcast / Interview Set** (`hi_0110.jpg`, `cut_020`, `cut_030`) — Dark studio + warm backlit grid + lower-third nameplate (`NAME / ORG` + logo badge).
4. **Physical Data / Metaphor Stage** (`hi_0050.jpg` airplanes, `cut_044` Sam's Buffet, `cut_014` Workers Museum, `cut_091` seesaw).
5. **Map / Location Cutaway** (`cut_019` Europe map, `cut_008` Nvidia building exterior) — 1–2s geographical/company anchor.
6. **High-Contrast Manga Impact Frame** (`cut_012`, `cut_013`, `cut_047`) — Pure B&W radial speedlines for 0.3–0.8s on comedic shock or punchlines.

### Visual-Variety Guardrails (Preventing "Slide-Deck" Repetition in Long Videos)
- **Home-Base Reuse Cap:** Never keep the audience in the Home-Base Set (`ControlRoomSet` / `OfficeSet`) for more than **2 consecutive beats** or **>30% of any chapter**. Never drop an unrelated diagram or metaphor inside the Home-Base Set just by swapping a centered `wallSign` pill!
- **Richly Furnished Home-Base:** A home-base room must have real furniture (desk, monitor, whiteboard, shelves, coffee mug, calendar)—never an empty wall with 2 grey windows and 1 centered pill header.
- **Per-Chapter Variety Quota (Every 60–90s Chapter Must Include):**
  1. At least **1 Top-Down `DeskFlatLay`** (wood/mat desk + mug + pencil + tilted paper/equation/newspaper—no room walls visible),
  2. At least **1 Bespoke Chapter/Metaphor Environment** (`setsAct<N>.tsx`, e.g., kitchen fridge door for a magnet, 1953 lecture hall, oscilloscope lab) rather than forcing everything into Batch 0's 3 generic sets,
  3. At least **1 True Macro Insert (`z >= 2.5x`)** filling the frame with one hero object/dial, and
  4. **Asymmetric / OTS / Split-Screen Framing** so not every shot is centered at `x=960`.

---

## 6. Actionable Upgrade Checklist for Your Next Remotion Project

When building your next project (or upgrading [berita-kartun-by-saiful](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/berita-kartun-by-saiful)):

- [ ] **Upgrade [guy.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/1.lostinwood/video/src/LostInWood/guy.tsx) shading & fix `hair="bob"`:** Add `<radialGradient>` face highlight + subtle chin crescent shadow + 1.5px white rim highlight on outfits/chairs. **Note on `hair="bob"`:** in `guy.tsx`, `C -64 -326, 64 -326` peaks at `y=-310`, leaving an 18px bald forehead dome above the hair (`head` top is `y=-328`). Raise hair control points to `-348` (`C -74 -348, 74 -348`) so hair fully covers the top of the skull.
- [ ] **Split sets into 3 SVG `<g>` layers (Glitch-Free):** Far background uses soft desaturated low-contrast fills + glass overlay (`NO CSS filter: blur()` inside `<Cam>`, AND `Config.setChromiumOpenGlRenderer("swiftshader")` in `remotion.config.ts`!), sharp midground walls, and `strokeWidth={3.5–4.5}` foreground heroes + ground shadows.
- [ ] **Keep architectural context & variety in EVERY scene:** Even metaphor/diagram/comparison shots must sit inside a distinct grounded room (kitchen counter/oven, server racks with far-wall corridor, conference/stage)—**do not** reuse one bare dark grid backdrop across 3–4 scenes or leave characters in blank solid/gradient voids.
- [ ] **Zoom-safe margins, numeric fidelity, & marker typography:**
  - Keep wall signs/titles inside `x: 340..1580, y: 230..850` if zoomed `1.5x–1.65x` (or cap room zoom at `<= 1.38x`) so labels never clip off screen edges.
  - Use handwritten marker font (`hand`/`sign`) on **whiteboards, signs, receipts, and banners** (not generic `Inter` everywhere); avoid `"1"` in `Kalam` (use sans-serif/monospace or `"ONE"` / `"1x"`).
  - Match exact script numbers visually (if script says `12`, draw `12`, not `10`), and never duplicate a desk mug in a character's raised hand (`1` mug per character).
- [ ] **Build a rich, shaded Reusable Prop Kit (`props.tsx`):**
  - Give **every hero prop** (receipts, burgers, scales, split-flap boards, couriers) **2-stop `<linearGradient>` shading + subtle white rim highlights**—not flat unshaded fills.
  - `DeskFlatLay` (top-down wood/white desk + mug + keyboard + tilted shrinking/growing paper/receipt)
  - `LowerThirdBadge` (for real people/companies: Name + Org + icon circle, rendered in screen space outside `<Cam>`)
  - `TickerCounter` / `WallCalendar` / `ImpactSpeedlines` / `PhysicalChart`
- [ ] **Brighten default lighting:** Reserve `multiply` dark overlays for horror/night beats only; default to clean `120–150` luminance rooms (warm `#e8e4da` walls, `~28–33%` saturation accents).
