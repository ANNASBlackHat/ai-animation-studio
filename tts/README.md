# TTS Reference Voices & OmniVoice Generator

Reference audio clips (`.wav`, 24 kHz mono) and their exact verbatim transcripts (`.txt`) for zero-shot voice cloning with [`k2-fsa/OmniVoice`](https://github.com/k2-fsa/OmniVoice).

## Structure

```
tts/
├── README.md
├── generate.py
└── en/
    ├── narrator.wav   / narrator.txt
    ├── maya.wav       / maya.txt
    ├── troy.wav       / troy.txt
    └── specialist.wav / specialist.txt
```

Add additional language folders (e.g. `id/`, `ja/`) following the same `<speaker>.wav` + `<speaker>.txt` convention.

## `en/` Voice Profiles

Sourced from `projects/6.water-earth/public/water-earth/cues/`:

| Speaker | Source Cues | Duration | Role / Tone | Transcript (`<speaker>.txt`) |
| :--- | :--- | :--- | :--- | :--- |
| `narrator` | `N001` + `N002` + `N003` | 10.11s | Male, documentary baritone | Pick up a glass of cold tap water. It looks clear, simple, and totally ordinary. But every single drop inside that glass is older than the Sun. |
| `maya` | `D006` + `D011` | 8.81s | Female, expressive | Earth started off dry, rocky, and completely broke. Comets brought a splash. Asteroids brought the whole swimming pool. |
| `troy` | `D005` + `D007` + `D009` | 9.82s | Young male, relatable | The frost line? Like a giant cosmic freezer aisle? Wait. Giant ice boulders just crashed into us? Case closed, right? Comets brought the oceans. |
| `specialist` | `S003` + `S003B` | 7.85s | Authoritative / character | There could be three whole oceans locked inside the mantle! Yep! Squeezed tight under insane pressure! |

## `id/` Voice Profiles

Sourced from `projects/12.uniq-starbuck/public/uniq-starbuck/cues/`:

| Speaker | Source | Duration | Role / Tone | Transcript (`<speaker>.txt`) |
| :--- | :--- | :--- | :--- | :--- |
| `narrator` | `N1` + `N2` + `N3` | 8.31s | Male, documentary baritone | Starbucks itu jualan kopi, kan? Ternyata bukan itu bisnis utamanya. Begini. Kamu isi saldo aplikasi seratus ribu. |
| `customer` | `S1` + `D3` + `D5` | 5.45s | Female, expressive | Padahal kopinya belum aku minum. Bisa ditarik tunai nggak? Poinku kok masih di sini? |
| `barista` | `D2` + `D4` | 5.47s | Male, calm / smug | Tenang. Biar kamu balik lagi. Nggak bisa. Bunganya juga nol persen. |
| `owner` | `S3` + `D6` | 5.82s | Young male, warm / relatable | Aduh, mukanya familiar, namanya siapa ya? Tenang. Biar kamu balik lagi. |

## Usage

### 1. Local (Default — No Colab Required)

`generate.py` runs locally out of the box and auto-detects `cuda:0`, Apple `mps`, or `cpu`:

```bash
pip install omnivoice soundfile
```

Single clip:
```bash
python tts/generate.py \
  --lang en \
  --voice narrator \
  --text "Every single drop of water on Earth is older than the Sun." \
  --out tts/out/sample.wav
```

Batch from a `cues.json` manifest (`[{"id": "N001", "speaker": "narrator", "text": "..."}]`):
```bash
python tts/generate.py \
  --lang en \
  --manifest projects/6.water-earth/public/water-earth/cues.json \
  --out-dir tts/out/cues
```

### 2. Optional: Offload to Google Colab GPU (`--colab`)

Using Colab is **completely optional**. If you want faster synthesis on a remote GPU without local VRAM, pass `--colab` (requires `google-colab-cli`):

```bash
python tts/generate.py \
  --lang en \
  --voice narrator \
  --text "Every single drop of water on Earth is older than the Sun." \
  --out tts/out/sample.wav \
  --colab --gpu T4
```

By default, `--colab` tries your configured CLI profiles in order (`colab`, `colab-uniqlocal`, `colab-onepercent`), installs `omnivoice` + `soundfile`, uploads only the needed `<speaker>.wav/.txt` references, synthesizes on GPU, downloads the output `.wav` files, and stops the Colab session automatically when done.
