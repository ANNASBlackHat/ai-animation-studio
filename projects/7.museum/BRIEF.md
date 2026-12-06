# CHAPTER BUILD BRIEF — The Saturday Museum (Remotion)

You are building **one chapter** of a 2D SVG cartoon horror-documentary in Remotion.
Follow this contract exactly. Work in `/Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/7.museum/video`.

## Read first (do not skip)
- The chapter spec: `../shot-by-shot-production/1.cold-open` (shot table with times, camera, action, cost tier).
- The shared kit: `src/Museum/kit.tsx`, `src/Museum/guy.tsx`, `src/Museum/cast.ts`, `src/Museum/props.tsx`, `src/Museum/sets.tsx`, `src/Museum/timing.ts`.
- The working example of composing sets/characters/props: `src/Museum/MuseumVideo.tsx`.
- Word timings: `src/Museum/words.json` (or use `timing.ts` helpers).

## Global rules (from the client)
- **Pre-roll:** a `1.0s` black **"FICTION"** card before the VO starts.
- **Shot pacing:** nothing over `3.5s`; most shots `1.5–2.6s`. Snap sub-cuts to VO word times.
- **Art tiers:** `A` = camera move/crop/overlay on existing art; `B` = new background/prop/Document-Mode UI; `C` = new character pose/angle.
- **Color script:** Sunlit Saturday Warmth (limestone, skylight gold, bright **red velvet ropes**, protagonist **blue jacket** anchor) · Cold Fluorescent for Rules 2 & 4 · Pitch Black + spot cones for Rule 3 · **Document Mode** = flat warm aged paper, zero grain, zero drift. **No red UI** — red is ONLY the velvet ropes and the Rule 4 sneaker; use white/brass/green for graphics.
- **Look:** animate characters on 2s (use `on2s(f)`); subtle handheld drift; light grain + breathing vignette (`<Finish/>`).
- Every shot gets a sound cue; **J-cuts lead ~0.5s** (start the incoming sound ~0.5s before the visual cut).

## Technical contract (must compile: run `npx tsc` → 0 errors)
- Story clock is 30 fps (`BASE` in timing.ts); the composition renders at 60 fps. Use `storyFrame(frame, fps)` from `kit.tsx` to get `f`; write windows in story frames via `T(voSec)` / `w(a,b)` from `timing.ts` (VO-relative seconds; `T()` already adds the 1.0s pre-roll).
- Every scene window is `[T(a), T(b)]` and each shot returns `null` outside it. No `f === n`; always ranges.
- Use `<Cam t={local} dur={dur} from={[cx,cy,z]} ...>` for camera; `<Stage>` for the SVG root; `<ParallaxLayer depth={0.35|0.65|1.0} camX={...}>` for depth.
- **Do NOT use CSS `filter: blur()`** (swiftshader render). Simulate soft focus with opacity + a translucent veil only.
- Every `<Guy>` on screen MUST have a unique `id` (used for clipPath ids).
- Red is reserved (see rules). No neon/HUD.
- Reuse `sets.tsx` (`LobbySet`), `props.tsx`, `guy.tsx`, `cast.ts`. You may APPEND new exports to `props.tsx`/`sets.tsx` if a shot needs them, but never edit existing exports.

## Chapter 1 window
- VO-relative `0.00 → 107.10s`. Story frames `T(0)=30` … `T(107.1)=3243`. So the composition duration is `3243` story frames.
- Shot times in the spec are VO-relative seconds — feed them to `T()`.

## Deliverable
1. Create `src/Museum/scenesColdOpen.tsx`:
   - One small component per shot (e.g. `Shot01`, `Shot02`, …) each gated by its window and returning `null` outside it, using the kit.
   - Export `const COLDOPEN_DURATION = 3243;` and `export const ColdOpenVideo: React.FC` which:
     - renders the black **"FICTION"** card for absolute `0 → 1.0s` (story 0..30) — centered white `hand` text "FICTION";
     - renders all shots for the rest;
     - plays the VO: `<Sequence from={toReal(T(0), fps)} durationInFrames={Math.round(107.1 * fps)}><Audio src={staticFile("museum/voice.wav")} /></Sequence>` (import `Audio` from `@remotion/media`, `Sequence`/`staticFile`/`useVideoConfig` from `remotion`, `toReal` from `./kit`);
     - plays cut-synced SFX from `staticFile("museum/sfx/<name>.wav")` (available: `boom,pop,riser,sparkle,thud,tick`) via `<Sequence>` + `<Audio volume={0.15-0.6}/>`.
2. In `src/Root.tsx`, add ONE composition: `<Composition id="Ch1" component={ColdOpenVideo} durationInFrames={real(COLDOPEN_DURATION)} fps={60} width={1920} height={1080} />` (keep the existing `Museum` composition and imports intact).

## Finish
- Run `npx tsc` and ensure 0 errors.
- Then render a few check stills:
  `npx remotion still Ch1 out/ch1/t01.png --frame=120` (pick frames mid-shot for several shots).
- Report back: the files you created/changed, the exact `tsc` result, and any shots you could not build (and why). Do NOT touch other chapters or `timing.ts`.

---

## TIMING — MANDATORY UPDATE (applies to every chapter)

The spec's shot times are **estimates (~170 wpm)**. The real narration is the source of truth.
You MUST snap every shot's `[a,b]` window to the actual spoken beat using `src/Museum/words.json`:

1. For each shot, take the narration line it illustrates (from the spec "What Happens").
2. Find that phrase's start time in `words.json` (match the words, punctuation-stripped). This is the shot's `a`.
3. The shot's `b` = the `a` of the NEXT shot. The chapter's last shot ends at the chapter end time.
   (If a beat runs > 3.5s, it just means the spec under-split it — flag it; do not invent times.)
4. Real chapter boundaries (VO-relative seconds):
   coldOpen 0 → 107.1 · rule1 107.1 → 176.2 · rule2 176.2 → 253.6 · rule3 253.6 → 324.0 ·
   rule4 324.0 → 406.8 · rule5 406.8 → 501.6 · reveal 501.6 → 585.01.

### Chapter-relative windows (for chapters AFTER Ch1)
Each chapter renders on its OWN local timeline: local frame 0 = the chapter's absolute start.
Use the helpers in `timing.ts`:
- `chDur(id)` → chapter length in story frames (use as the composition duration).
- `chWin(id, a, b)` → chapter-local `[start,end]` window for VO-relative seconds a..b.
- Voice audio: `<Audio src={staticFile("museum/voice.wav")} trimBefore={toReal(T(chStartAbs(id)), fps)} trimAfter={toReal(T(chEndAbs(id)), fps)} />` at local frame 0.
(Ch1 already used absolute windows because its start is 0.0 — keep it as is.)

### FICTION pre-roll
Only render the black "FICTION" card in Ch1 (absolute 0 → 1.0s). Later chapters must NOT render it.
