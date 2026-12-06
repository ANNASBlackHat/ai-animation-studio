# Camera Movements & Framing Study

**Reference Video:** *Why Companies Are Hiring Humans Again* (`Paper Billions`, 15:06, `yB0ZCC9-gfw`)  
**Methodology:** Global 10-fps block-matching telemetry across 405 shots (≥0.4s) + 10-fps micro-strips ([cam/](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/cam)) + 44-shot framing audit ([shot_size_audit.jpg](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/cam/shot_size_audit.jpg)).

---

## 1. Camera Motion Telemetry (405 Shots ≥ 0.4s)

| Camera Behavior | Share | Measured Speed / Details |
|---|---:|---|
| **Static Hold** | **8.8%** (34) | Rare! Used briefly for crisp text cards or sudden deadpan pauses |
| **Zoom-In (Push-In)** | **25.8%** (100) | **Median 3.6%/s** (mean **4.7%/s**) for subtle tension; up to **~19%** on map/reveal shots |
| **Zoom-Out (Pull-Back)** | **5.4%** (21) | **Median 4.6%/s** (mean **6.8%/s**) to reveal context (e.g., museum, scoreboard, long receipt) |
| **Horizontal/Vertical Pan** | **4.4%** (17) | **Median 58 px/s** at 1080p (mean **60 px/s**) |
| **Complex / Multi-Layer / Shake / Whip** | **55.6%** (215) | Foreground-over-background parallax, character tracking, snap-zooms, and shake |

---

## 2. Five "Devil in the Details" Camera Techniques (Observed in 10fps Strips)

### A. The 0.25s Snap-Zoom (`micro_snap_whip.jpg`, `0.70s – 0.95s`)
- Instead of drifting linearly from frame 0, they **hold clean for 0.70s** (letting you read the characters), then fire a **0.25s exponential ease-in snap zoom** (`1.0x → ~2.5x`) directly into the `AI` chip right before the hard cut at `1.00s`.
- **Rule:** Use slow linear drift (`3–5%/s`) for *exposition*, and **6–8 frame ease-in/ease-out snap-zooms** for *keyword punctuation*.

### B. True 2.5D Multi-Layer Parallax (`149.7s – 150.4s` & `micro_parallax.jpg`)
- Measured pixel displacement during the buffet pan (`149.7s–150.4s`):
  - **Far wall / `SAM'S` sign:** shifted `6 px` (at 320w = `36 px` at 1080p)
  - **Foreground buffet counter:** shifted `16 px` (at 320w = `96 px` at 1080p)
- That's a **~2.6× foreground-to-background speed ratio**, making a flat SVG scene feel like a real 3D camera dolly!
- **In Remotion:** Never scale/translate the entire `<svg>` as one flat layer when panning. Put `<g transform="translate(x * 0.35)">` on Far BG, `<g transform="translate(x * 0.65)">` on Midground, and `<g transform="translate(x * 1.0)">` on Foreground!

### C. Progressive Scale Step-Ins on Dialogue (`shot_size_audit.jpg`, `#9–#13`)
Never cut back to the exact same crop during a conversation. Watch the CEO Office hook (`9.2s–14.5s`):
- `#9` (`9.2s`): **Wide (`1.0x`)** — full room, calendar, Accountant, Robot, CEO.
- `#10` (`11.1s`): **Medium (`~1.25x`)** — CEO kicks feet onto desk.
- `#11` (`12.5s`): **Medium-Tight (`~1.45x`)** — Accountant's back edge cropped; tighter on Robot + CEO (`"Basically nothing"`).
- `#12–#13` (`13.3s–14.1s`): **Tight (`~1.65x–1.75x`)** — pushes closer on CEO's smug smile (`"It's software"`).
- **Minimum cut jump rule:** Jump **at least +20% to +35% in scale** (or change angle) between consecutive cuts in the same room so it never looks like an accidental jump-cut.

### D. Cinematic Staging: OTS, Rack Focus, and Pull-Back Payoffs (`#35–#44`)
In the 12-second finale (`850.1s–860.6s`), they pack **four advanced film techniques** into 2D vector art:
1. **Torn-Paper Split-Screen (`#35`, `850.1s`):** Connects two locations (CEO desk vs. Denise on bench) with a jagged paper divider.
2. **2D Rack-Focus Blur (`#36`, `852.4s`):** CEO (left half) stays razor-sharp while Denise (right half) blurs out via CSS `filter: blur(8px)`—instantly shifting viewer attention to the CEO's reaction without cutting away!
3. **Over-The-Shoulder (OTS) Doorway Shot (`#40–#41`, `856.7s–857.5s`):** Dark silhouette of the CEO's head/shoulder sits in the left foreground (`scale ~1.5x`) looking *through* a glass office door at the Accountant holding the receipt.
4. **High/Wide Pull-Back Payoff (`#42–#44`, `858.8s–860.6s`):** Ends with a wide reverse/pull-back revealing the receipt snaking all the way out the office door.

### E. Controlled Macro Shake (`micro_shake.jpg`, `239.7s – 241.8s`)
- When the robot meter spikes `$64 → $79`, the camera cuts to an **Extreme Macro (`~3.0x`)** framing just the chest LED (with a faint **reflection of the sweating CEO** on the LED glass!), vibrating `~15–24px` (1080p) vertically/horizontally with subtle motion blur (`blur(1–2px)`).
- Notice shake is reserved strictly for **extreme stress/breakage**—never left on idle dialogue.

---

## 3. Concrete Upgrades for `<Cam>` in [kit.tsx](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/1.lostinwood/video/src/LostInWood/kit.tsx)

Your current `Cam` in [kit.tsx:29-47](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/1.lostinwood/video/src/LostInWood/kit.tsx#L29-L47) moves one flat `<div transform="...">` with `easeIO` + continuous handheld drift. To unlock Paper Billions' camera feel:

1. **Add `<ParallaxLayer>` for ALL horizontal planes (including the floor) on wide shots:** Put far background (`depth=0.35`), midground walls (`depth=0.65`), and **floor + foreground characters (`depth=1.0`)** in `ParallaxLayer`, and pan `camX` by **`>= 200–320px`** on wide establishing/metaphor shots (`StartupOffice` pan, `KitchenStage`, `ServerRoom`) so depth motion is unmistakably visible.
2. **Enforce Zoom Safe-Box Math on Step-Ins:** At `1920×1080` centered on `(960, 540)`, zooming to `z = 1.60x` crops the viewport down to **`x: 360..1560`, `y: 202..878`**. Never place whiteboard headlines or calendars at `y < 220` if a scene zooms `1.5x–1.68x` (either place wall headers inside `y: 240..840`, cap office dialogue step-ins at `z <= 1.38x`, or shift `cy` upward to keep headers uncut).
3. **Keep `snapIn` strictly for `6–8 frame` (0.20–0.27s) impact sub-windows & reserve drift for story rooms:** Never apply `snapIn` across an entire 60–80f scene and never pass `t={0} dur={1}` (which bypasses the curve). Hold clean, then trigger `snapIn` over the final `6–8` story frames of the shot (`1.0x → 1.6–2.4x`). Turn sinusoidal handheld `drift = 0` on clean data-chart/flat-lay stages.
4. **Make Macro Shots truly Macro (`z >= 2.6–3.0`) with clean glass reflection:** Frame tight enough that the hero meter/receipt fills the viewport (`z = 2.6–3.0`). Keep any character reflection on the LED screen extremely subtle (`opacity <= 0.08` or off-center edge sheen) so it never smudges behind LED text.
5. **Mandatory Cinematic Staging (include >= 2 of OTS, Rack-Focus, and Torn-Paper Split-Screen):**
   - Never use CSS `filter: blur(...)` inside `<Cam>` (use `Config.setChromiumOpenGlRenderer("swiftshader")` in `remotion.config.ts` and simulate soft focus cleanly via `opacity` drop + semi-transparent atmospheric veil `rgba(243,241,235,0.28)` over the out-of-focus plane, animating both planes in opposition).
   - Draw `<OtsShoulder>` as a **single connected silhouette path** (head/ear curve seamlessly joining neck and wide shoulder sloping down past `y=1080`—never a detached circle floating over a trapezoid!), anchored to the visible viewport edge. **Hide the OTS silhouette completely (`pull <= 0.15`) before pulling back to reveal the same character in-room** so two copies of the same person never appear on screen at once.
