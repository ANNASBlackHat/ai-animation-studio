# Audio & Sound Design Study

**Reference Video:** *Why Companies Are Hiring Humans Again* (`Paper Billions`, 15:06, `yB0ZCC9-gfw`)  
**Methodology:** EBU R128 loudness metering (`ffmpeg`), 10-ms LF/HF transient alignment across 418 hard cuts, F0 pitch estimation, and direct listening + spectrogram inspection of 3 representative clips ([audio/](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/reference/paper-billions-yB0ZCC9-gfw/audio)).

---

## 1. Mastering & Loudness Targets

| Metric | Measured Value | Takeaway for Your Mix |
|---|---:|---|
| **Integrated Loudness** | **-14.7 LUFS** | Mastered right at YouTube's `-14 LUFS` target |
| **Loudness Range (LRA)** | **2.2 LU** (`-15.8` to `-13.6 LUFS`) | Very tight dynamic control—quiet whispers (`"Sir."`) remain audible without blasting peaks |
| **True Peak Ceiling** | **-2.5 dBFS** | Safe headroom below `0 dBFS` (prevents AAC/MP3 transcoding distortion) |
| **Speech Median Level** | **-19.8 dBFS** | Consistent vocal presence across all speakers |
| **Music Bed Floor (in 1.3–2.0s pauses)** | **-27.8 to -34.4 dBFS** | Music sits **~10–14 dB below speech** and only swells slightly during act gaps |

---

## 2. Cut-Synced SFX Architecture (Why Every Edit Hits)

Aligning 10-ms high-frequency (`>3.5 kHz`) and sub-bass (`<160 Hz`) spikes against all **418 hard cuts**:
- **74.2% of hard cuts** (`310 / 418`) have a sharp SFX transient within `±150 ms` of the visual cut!
- **Median transient timing:** **`+50 ms`** (mean `+24.3 ms`) — roughly **1–2 frames after the cut** (or starting right across the whip-pan).

### The 6-Sound Core SFX Palette (Heard in Clips 1–3)
1. **Whip-Pan Whoosh** (`clip_01_hook.mp3`, `2.25s`) — Smooth air sweep glued directly to every `0.25s` horizontal whip-pan blur.
2. **Staggered Pop / UI Tick** (`1.0–2.0s` & `239.7–241.8s`) — Rapid soft pops/clicks synced to disappearing workers (`JOBS CUT`) or ticking LED numbers (`$64 → $79`).
3. **Physical Prop Foley** (`4.7–6.2s` printer chatter/paper tear, `233.2s` paper burst flutter, `235.5s` steam hiss, `850s` phone ringtone) — Grounds 2D SVG props in physical reality.
4. **Impact / Glitch Hit** (`237.5s`, visible as a full-spectrum vertical spike in `clip_02_selftalk_spec.png`) — Sharp crash/thud on the `0.25s` B&W manga impact frame (`"Oops, that broke something"`).
5. **Comedic Music Mode-Switch** (`9.0s` in `clip_01_hook.mp3`) — Music shifts from tense documentary pulse to light pizzicato/plucked strings the moment it cuts to the smug CEO dialogue.
6. **Hard Silence Drop (`-120 dBFS` / room decay)** (`35.87–39.74s` & `862.30–867.00s`) — Music cuts dead right at the end of a punchline (`"Sir. It's software."`) before a single dry thud/blackout.

---

## 3. Multi-Voice Casting & Character Audio Processing

Unlike a single narrator reading character lines, Paper Billions uses **distinct vocal identities + subtle acoustic processing** so the listener knows *who* is talking even without looking at the screen:

| Role | Vocal Character | Acoustic Treatment |
|---|---|---|
| **Narrator** | Measured, dry documentary baritone (~160 WPM) | Clean center vocal, zero reverb/EQ gimmick |
| **CEO** | Deeper, relaxed, smug delivery | Slightly warmer/lower register |
| **Accountant** | Higher-tension, nervous delivery (`"Sir."` whispered softly) | Expressive micro-pauses & breathy sighs |
| **Denise** | Distinct female voice (`256 Hz` F0 in Act 1) | **Telephone bandpass filter (`~300Hz–3.4kHz`)** during the `850s` split-screen phone call (`clip_03_denise_call_spec.png`) |
| **AI Robot** | Synthetic / vocoded modulation | Light ring-mod / metallic chorus so every robot line (`"Reading. Thinking..."`) is unmistakable |

---

## 4. Concrete Audio Upgrades for Your Remotion Pipeline

In Project 1 ([LostInWood.tsx:431-440](file:///Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/1.lostinwood/video/src/LostInWood/LostInWood.tsx#L431-L440)), you already place a VO track + `<Sequence>` SFX cues (`pageTurn`, `whoosh`). To match Paper Billions' broadcast polish:

1. **Multi-Voice TTS, Clean Tail Padding, & Intelligible Robot FX:**
   - Assign genuinely distinct voices/accents to every distinct role (`Narrator` US baritone `ryan-medium`, `Founder/CEO` UK `alan-medium`, `Maya` female `amy-medium`, `Bot` clear male `joe-medium`).
   - **Pad every generated TTS cue** with `150 ms` of trailing silence before measuring/concatenating so final consonants (e.g., `"monolith"`, `"software"`) never get clipped!
   - **Phone-call filter:** `-af "highpass=f=350,lowpass=f=3200,acompressor"`
   - **Robot voice filter (preserve consonant clarity!):** NEVER use `danny-low` at fast `lengthScale < 0.95` or stack `flanger` + `aecho > 5ms` (which garbles `"Timeout!"` into `"panot!"` and blurs `"auth"`). Use a crisp articulated voice (`joe-medium` or `ryan-medium` at `lengthScale = 1.0`) with **subtle highpass + tight `3–4ms` metallic comb (`-af "highpass=f=260,aecho=0.8:0.45:4:0.22"`)** and listen to the generated Bot clip to confirm every word is 100% intelligible.
2. **Clean, Properly Ducked Music Bed + Mode-Switch (`-12` to `-15 dB` under VO):**
   - **CRITICAL `kartun-bed.mjs` fix:** `kartun-bed.mjs` includes a raw white-noise 8th-note shaker (`x - last`) that produces sharp `17 kHz` metronomic clicks. Always filter generated beds with `ffmpeg -i raw_bed.wav -af "highpass=f=60,lowpass=f=2400" bed.wav`.
   - **Two-Mode Bed (Comedic Mode-Switch):** Generate both `bed_main.wav` (`lowpass=f=2400`) and a stripped **comedy/dialogue stem** `bed_calm.wav` (`lowpass=f=550`, removing bright marimba plucks during office banter) so the music audibly shifts mood when entering CEO/Maya dialogue!
   - Mix bed **-12 to -15 dB below speech**: set Remotion bed `volume` to **`0.08–0.11`** during speech and **`0.20–0.24`** only during `>0.8s` VO gaps.
   - **TRUE Silence Drop Clearance Rule:** To achieve a genuine dry silence drop (`< -45 dBFS` for `0.35–0.60s`) before the final punchline, **stop/mute ALL stems—bed, voice tails, AND long-ringing SFX like `ding`/`sparkle`—at least `0.25s` BEFORE the silence window** (never fire a `1.5s`-tail `ding` right before a silence drop!).
3. **Target 70%+ Cut-Synced SFX Coverage + Physical Foley (No Harsh `riser` Walls):**
   - Include physical foley (`pop.wav`, `tick.wav`, `thud.wav`, `boom.wav`, `sparkle.wav`, plus synthesized paper/steam/whoosh SFX) at `0.35–0.55` gain (`+0` to `+2f` after cut). **Never play `riser.wav` full-volume (`>0.20`) over speech**—filter or attenuate `riser` (`volume <= 0.18`) so it doesn't blast a `16 kHz` broadband noise wall over VO.
4. **Final Mastering Pass (`ffmpeg` Two-Pass Loudnorm):**
   - After Remotion renders, normalize the final MP4 audio to exact YouTube spec (`-14 LUFS`, **True Peak `<= -2.0 dBFS`**):
     `ffmpeg -i in.mp4 -c:v copy -af "loudnorm=I=-14:TP=-2.2:LRA=3:linear=true" -c:a aac -b:a 192k out_mastered.mp4`
     and verify with `ffmpeg -i out_mastered.mp4 -af ebur128=peak=true -f null -` that True Peak is `<= -2.0 dBFS`!
