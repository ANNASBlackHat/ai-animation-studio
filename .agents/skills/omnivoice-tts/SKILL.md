---
name: omnivoice-tts
description: Generate multi-speaker, zero-shot voice-cloned TTS audio using k2-fsa/OmniVoice (`tts/generate.py`) and reference clips in `tts/<lang>/`. Runs locally by default (CUDA, MPS, or CPU) and optionally offloads to a Google Colab GPU (`--colab`) with automatic profile fallback (`colab`, `colab-uniqlocal`, `colab-onepercent`). Use when generating voiceovers for video projects, adding new cloned speaker voices, or replacing paid TTS APIs with open-source voice cloning.
---

# OmniVoice TTS Skill (`tts/`)

Generate voice-cloned `.wav` lines and batch cue sets using [`k2-fsa/OmniVoice`](https://github.com/k2-fsa/OmniVoice) via [`tts/generate.py`](../../../tts/generate.py).

## Directory Layout

```
tts/
├── README.md
├── generate.py
└── <lang>/                  # e.g. en/
    ├── <speaker>.wav        # 5–10s clean, single-speaker, 24 kHz mono WAV
    └── <speaker>.txt        # Exact verbatim transcript of <speaker>.wav
```

## Available `en` Voices (`tts/en/`)

- `narrator` (10.11s) — male, documentary baritone
- `maya` (8.81s) — female, expressive
- `troy` (9.82s) — young male, relatable
- `specialist` (7.85s) — authoritative / character

## Workflow

### 1. Local Generation (Default — No Colab Required)

`tts/generate.py` auto-detects `cuda:0`, Apple `mps`, or `cpu`:

```bash
# Single line
python3 tts/generate.py \
  --lang en \
  --voice narrator \
  --text "Your line here." \
  --out tts/out/sample.wav

# Batch from a cues.json manifest ([{id, speaker, text}, ...])
python3 tts/generate.py \
  --lang en \
  --manifest projects/<project>/public/<name>/cues.json \
  --out-dir tts/out/cues
```

### 2. Optional: Offload to Google Colab GPU (`--colab`)

Colab is **optional**. When local hardware is too slow, pass `--colab`:

```bash
python3 tts/generate.py \
  --lang en \
  --manifest projects/<project>/public/<name>/cues.json \
  --out-dir tts/out/cues \
  --colab --gpu T4
```

- Automatically tries `colab`, `colab-uniqlocal`, and `colab-onepercent` in order if a profile hits quota or `503`.
- Installs `omnivoice` + `soundfile`, uploads only the required `<speaker>.wav/.txt` files, runs generation on GPU, downloads outputs, and always runs `colab stop` in a `finally` block.

### 3. Adding a New Speaker or Language

1. Prepare a clean 5–10s single-speaker clip as 24 kHz mono WAV:
   ```bash
   ffmpeg -y -i raw.wav -ar 24000 -ac 1 tts/<lang>/<speaker>.wav
   ```
2. Write the exact verbatim transcript to `tts/<lang>/<speaker>.txt`.
3. Document the speaker in `tts/README.md`.

### 4. Integrating with Video Projects (Remotion)

After generating raw cue `.wav` files, keep the standard FFmpeg post-processing pipeline (`silenceremove`, speaker high-pass/EQ, `loudnorm=I=-19:TP=-3:LRA=4`, `apad=pad_dur=0.15`), concatenate with per-cue silence gaps into `voice.wav` / `voice.mp3`, emit `cues.json` + `cues.ts`, and run Whisper (`transcribe-local.mjs`) for word-level timestamps (`words.json`).
