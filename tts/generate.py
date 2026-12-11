#!/usr/bin/env python3
"""Generate voice-cloned TTS audio using k2-fsa/OmniVoice.

Runs locally by default (auto-detecting CUDA, MPS, or CPU).
Pass --colab to optionally offload generation to a Google Colab GPU session.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

TTS_ROOT = Path(__file__).resolve().parent
DEFAULT_PROFILES = ("colab", "colab-uniqlocal", "colab-onepercent")


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="OmniVoice TTS generator (local or optional Colab GPU)")
    p.add_argument("--lang", default="en", help="Language subfolder under tts/ (default: en)")
    p.add_argument("--voices-dir", type=Path, default=None, help="Override path to <voice>.wav/.txt directory")
    p.add_argument("--voice", help="Speaker name (matches <voice>.wav and <voice>.txt) for single-clip mode")
    p.add_argument("--text", help="Text to synthesize for single-clip mode")
    p.add_argument("--out", type=Path, help="Output WAV path for single-clip mode")
    p.add_argument("--manifest", type=Path, help="JSON list of {id, speaker, text} cues for batch mode")
    p.add_argument("--out-dir", type=Path, help="Output directory for batch mode (<id>.wav)")
    p.add_argument("--overwrite", action="store_true", help="Regenerate existing WAV files in batch mode")
    p.add_argument("--model", default="k2-fsa/OmniVoice", help="Hugging Face model ID")
    p.add_argument("--device", default="auto", help="Device: auto, cuda:0, mps, or cpu")
    p.add_argument("--colab", action="store_true", help="Run generation on a temporary Google Colab GPU session")
    p.add_argument("--gpu", default="T4", help="Colab GPU type when --colab is set (default: T4)")
    p.add_argument(
        "--colab-profile",
        action="append",
        dest="colab_profiles",
        help="Colab CLI binary to try (repeatable; defaults to colab, colab-uniqlocal, colab-onepercent)",
    )
    p.add_argument("--session", default="omnivoice-tts", help="Colab session name when --colab is set")
    return p.parse_args()


def load_tasks(args: argparse.Namespace) -> list[dict[str, str]]:
    if args.manifest:
        if not args.out_dir:
            raise SystemExit("--out-dir is required with --manifest")
        raw = json.loads(args.manifest.read_text(encoding="utf-8"))
        return [
            {
                "id": str(item["id"]),
                "speaker": str(item["speaker"]),
                "text": str(item["text"]),
                "out": str(args.out_dir / f"{item['id']}.wav"),
            }
            for item in raw
        ]
    if not (args.voice and args.text and args.out):
        raise SystemExit("Provide either (--voice, --text, --out) or (--manifest, --out-dir)")
    return [{"id": args.voice, "speaker": args.voice, "text": args.text, "out": str(args.out)}]


def resolve_device(requested: str) -> tuple[str, object]:
    import torch

    if requested != "auto":
        dtype = torch.float16 if requested.startswith("cuda") else torch.float32
        return requested, dtype
    if torch.cuda.is_available():
        return "cuda:0", torch.float16
    if getattr(torch.backends, "mps", None) and torch.backends.mps.is_available():
        return "mps", torch.float16
    return "cpu", torch.float32


def run_local(args: argparse.Namespace, voices_dir: Path, tasks: list[dict[str, str]]) -> None:
    import soundfile as sf
    from omnivoice import OmniVoice

    pending = [t for t in tasks if args.overwrite or not Path(t["out"]).exists()]
    if not pending:
        print("All output files already exist (use --overwrite to regenerate).")
        return

    device, dtype = resolve_device(args.device)
    print(f"Loading {args.model} on {device} ({dtype})...")
    model = OmniVoice.from_pretrained(args.model, device_map=device, dtype=dtype)
    sr = int(getattr(model, "sampling_rate", 24000))

    prompts: dict[str, object] = {}
    for speaker in sorted({t["speaker"] for t in pending}):
        wav_path = voices_dir / f"{speaker}.wav"
        txt_path = voices_dir / f"{speaker}.txt"
        if not wav_path.exists() or not txt_path.exists():
            raise FileNotFoundError(f"Missing reference files for '{speaker}' in {voices_dir}")
        ref_text = txt_path.read_text(encoding="utf-8").strip()
        prompts[speaker] = model.create_voice_clone_prompt(ref_audio=str(wav_path), ref_text=ref_text)

    for idx, task in enumerate(pending, start=1):
        out_path = Path(task["out"])
        out_path.parent.mkdir(parents=True, exist_ok=True)
        print(f"[{idx}/{len(pending)}] {task['id']} ({task['speaker']}): {task['text']}")
        wavs = model.generate(
            text=task["text"],
            language=args.lang,
            voice_clone_prompt=prompts[task["speaker"]],
        )
        sf.write(str(out_path), wavs[0], sr)


def _run_cmd(cmd: list[str], check: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(cmd, text=True, capture_output=False, check=check)


def _provision_colab(profiles: list[str], session: str, gpu: str) -> str:
    available = [p for p in profiles if shutil.which(p)]
    if not available:
        raise RuntimeError(f"None of the Colab CLI binaries were found in PATH: {profiles}")
    for cli in available:
        print(f"Trying {cli} new -s {session} --gpu {gpu}...")
        proc = subprocess.run([cli, "new", "-s", session, "--gpu", gpu], text=True)
        if proc.returncode == 0:
            return cli
        print(f"{cli} failed (exit {proc.returncode}); trying next profile if available...")
    raise RuntimeError("Could not provision a Colab GPU session with any profile.")


def run_colab(args: argparse.Namespace, voices_dir: Path, tasks: list[dict[str, str]]) -> None:
    pending = [t for t in tasks if args.overwrite or not Path(t["out"]).exists()]
    if not pending:
        print("All output files already exist (use --overwrite to regenerate).")
        return

    profiles = args.colab_profiles or list(DEFAULT_PROFILES)
    cli = _provision_colab(profiles, args.session, args.gpu)
    remote_dir = "/content/omnivoice_job"
    remote_voices = f"{remote_dir}/voices"
    remote_out = f"{remote_dir}/out"

    try:
        _run_cmd([cli, "install", "-s", args.session, "omnivoice", "soundfile"])
        subprocess.run(
            [cli, "exec", "-s", args.session],
            input=f"import os\nos.makedirs('{remote_voices}', exist_ok=True)\nos.makedirs('{remote_out}', exist_ok=True)\n",
            text=True,
            check=True,
        )
        _run_cmd([cli, "upload", "-s", args.session, str(Path(__file__).resolve()), f"{remote_dir}/generate.py"])

        speakers = sorted({t["speaker"] for t in pending})
        for sp in speakers:
            for ext in ("wav", "txt"):
                src = voices_dir / f"{sp}.{ext}"
                if not src.exists():
                    raise FileNotFoundError(f"Missing reference file: {src}")
                _run_cmd([cli, "upload", "-s", args.session, str(src), f"{remote_voices}/{sp}.{ext}"])

        remote_tasks = [
            {"id": t["id"], "speaker": t["speaker"], "text": t["text"], "out": f"{remote_out}/{i}.wav"}
            for i, t in enumerate(pending)
        ]
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tmp:
            json.dump(remote_tasks, tmp, indent=2)
            tmp_manifest = Path(tmp.name)

        try:
            _run_cmd([cli, "upload", "-s", args.session, str(tmp_manifest), f"{remote_dir}/manifest.json"])
        finally:
            tmp_manifest.unlink(missing_ok=True)

        remote_cmd = (
            f"python {remote_dir}/generate.py "
            f"--lang {args.lang} --voices-dir {remote_voices} "
            f"--manifest {remote_dir}/manifest.json --out-dir {remote_out} "
            f"--model {args.model} --device cuda:0 --overwrite"
        )
        # Re-map each remote task's output path to <out-dir>/<id>.wav inside remote_out
        py_script = (
            "import json, pathlib, subprocess, sys\n"
            f"m = pathlib.Path('{remote_dir}/manifest.json')\n"
            "items = json.loads(m.read_text())\n"
            f"for it in items: it['out'] = f'{remote_out}/{{it[\"id\"]}}.wav'\n"
            "m.write_text(json.dumps(items))\n"
            f"sys.exit(subprocess.call({remote_cmd.split()!r}))\n"
        )
        subprocess.run([cli, "exec", "-s", args.session, "--timeout", "600"], input=py_script, text=True, check=True)

        archive_remote = f"{remote_dir}/out.tar.gz"
        subprocess.run(
            [cli, "exec", "-s", args.session, "--timeout", "600"],
            input=f"import shutil\nshutil.make_archive('{remote_dir}/out', 'gztar', '{remote_out}')\n",
            text=True,
            check=True,
        )
        out_dir = Path(pending[0]["out"]).parent
        out_dir.mkdir(parents=True, exist_ok=True)
        local_archive = out_dir / "_omnivoice_out.tar.gz"
        _run_cmd([cli, "download", "-s", args.session, archive_remote, str(local_archive)])
        shutil.unpack_archive(str(local_archive), str(out_dir))
        local_archive.unlink(missing_ok=True)
    finally:
        print(f"Stopping Colab session '{args.session}'...")
        subprocess.run([cli, "stop", "-s", args.session], check=False)


def main() -> None:
    args = parse_args()
    voices_dir = args.voices_dir or (TTS_ROOT / args.lang)
    tasks = load_tasks(args)
    if args.colab:
        run_colab(args, voices_dir, tasks)
    else:
        run_local(args, voices_dir, tasks)


if __name__ == "__main__":
    main()
