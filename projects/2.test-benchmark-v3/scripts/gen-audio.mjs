import { execSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const PROJECT_ROOT = path.resolve(import.meta.dirname, "..");
const VOICE_DIR = "/Users/annasblackhat/Documents/Experiment/ai-animation-news/projects/2.test-benchmark/scripts/piper-voices";
const OUT_DIR = path.join(PROJECT_ROOT, "public/microservices");
const CUES_DIR = path.join(OUT_DIR, "cues");
const SFX_OUT = path.join(OUT_DIR, "sfx");
const SFX_SRC = path.join(PROJECT_ROOT, "public/benchmark/sfx");
const SRC_OUT = path.join(PROJECT_ROOT, "src/Microservices");

fs.mkdirSync(CUES_DIR, { recursive: true });
fs.mkdirSync(SFX_OUT, { recursive: true });
fs.mkdirSync(SRC_OUT, { recursive: true });

const MODELS = {
  narrator: { model: path.join(VOICE_DIR, "en_US-ryan-medium.onnx"), len: 0.92 },
  founder: { model: path.join(VOICE_DIR, "en_GB-alan-medium.onnx"), len: 0.90 },
  maya: { model: path.join(VOICE_DIR, "en_US-amy-medium.onnx"), len: 0.92 },
  bot: { model: path.join(VOICE_DIR, "en_US-joe-medium.onnx"), len: 0.96 },
};

// pauseAfter = silence inserted after this cue (in seconds)
const CUES = [
  { id: "C01", speaker: "narrator", text: "Startups split one app into forty tiny microservices,", pauseAfter: 0.12 },
  { id: "C02", speaker: "narrator", text: "to scale to the moon.", pauseAfter: 0.25 },
  { id: "C03", speaker: "narrator", text: "Now their cloud bills are exploding.", pauseAfter: 0.22 },
  { id: "C04", speaker: "narrator", text: "How did this happen?", pauseAfter: 0.35 },
  { id: "C05", speaker: "maya", text: "Wait. How much faster is this?", pauseAfter: 0.22 },
  { id: "C06", speaker: "founder", text: "Ten times faster. Trust me.", pauseAfter: 0.35 },
  { id: "C07", speaker: "narrator", text: "See, a monolith is one kitchen.", pauseAfter: 0.22 },
  { id: "C08", speaker: "narrator", text: "Microservices split that into twelve kitchens across town.", pauseAfter: 0.22 },
  { id: "C09", speaker: "narrator", text: "Just to cook one burger,", pauseAfter: 0.12 },
  { id: "C10", speaker: "narrator", text: "your order hops through traffic.", pauseAfter: 0.28 },
  { id: "C11", speaker: "bot", text: "Calling login! Calling cart! Calling tax!", pauseAfter: 0.22 },
  { id: "C12", speaker: "maya", text: "They just clicked checkout.", pauseAfter: 0.22 },
  { id: "C13", speaker: "bot", text: "Network retry! Timeout!", pauseAfter: 0.35 },
  { id: "C14", speaker: "narrator", text: "Every hop adds latency, and another bill.", pauseAfter: 0.35 },
  { id: "C15", speaker: "narrator", text: "Even Amazon's Prime Video ditched microservices.", pauseAfter: 0.25 },
  { id: "C16", speaker: "founder", text: "Amazon? How much did they save?", pauseAfter: 0.22 },
  { id: "C17", speaker: "maya", text: "Ninety percent. On one monolith.", pauseAfter: 0.22, phone: true },
  { id: "C18", speaker: "founder", text: "Ninety percent?!", pauseAfter: 0.35 },
  { id: "C19", speaker: "narrator", text: "So startups are closing those eleven extra kitchens,", pauseAfter: 0.14 },
  { id: "C20", speaker: "narrator", text: "and cooking in one simple box.", pauseAfter: 0.30 },
  { id: "C21", speaker: "founder", text: "Wait. How much faster is this?", pauseAfter: 0.45 }, // TRUE SILENCE DROP window
  { id: "C22", speaker: "maya", text: "Ten times faster. Trust me.", pauseAfter: 0.10 },
];

const ffprobeDur = (file) => {
  const out = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${file}"`, { encoding: "utf8" });
  return parseFloat(out.trim());
};

const manifest = [];
const concatList = [];
let cursorSec = 0;

for (const cue of CUES) {
  const cfg = MODELS[cue.speaker];
  const rawWav = path.join(CUES_DIR, `${cue.id}_raw.wav`);
  const cleanWav = path.join(CUES_DIR, `${cue.id}.wav`);

  // Run piper
  const res = spawnSync(
    "piper",
    ["-m", cfg.model, "-f", rawWav, "--length-scale", String(cfg.len), "--sentence-silence", "0.08"],
    { input: cue.text + "\n", encoding: "utf8" }
  );
  if (res.status !== 0) {
    console.error("Piper failed for", cue.id, res.stderr);
    process.exit(1);
  }

  // Trim leading & trailing model dead-air, apply character EQ/FX, resample 44.1k stereo, loudnorm, pad 150ms tail
  const filters = [
    "silenceremove=start_periods=1:start_duration=0.01:start_threshold=-45dB",
    "areverse",
    "silenceremove=start_periods=1:start_duration=0.01:start_threshold=-45dB",
    "areverse",
  ];
  if (cue.speaker === "bot") {
    // Intelligible metallic comb filter per Study 05
    filters.push("highpass=f=260", "aecho=0.8:0.45:4:0.22");
  } else if (cue.phone) {
    // Telephone bandpass filter per Study 05
    filters.push("highpass=f=350", "lowpass=f=3200", "acompressor=threshold=-20dB:ratio=4");
  } else if (cue.speaker === "founder") {
    filters.push("highpass=f=75", "equalizer=f=180:t=q:w=1.2:g=1.5");
  } else {
    filters.push("highpass=f=80");
  }
  filters.push("aresample=44100", "loudnorm=I=-19:TP=-3:LRA=4", "apad=pad_dur=0.15");

  execSync(
    `ffmpeg -y -hide_banner -loglevel error -i "${rawWav}" -ac 2 -ar 44100 -af "${filters.join(",")}" "${cleanWav}"`,
    { stdio: "inherit" }
  );
  fs.rmSync(rawWav, { force: true });

  const dur = ffprobeDur(cleanWav);
  manifest.push({
    id: cue.id,
    speaker: cue.speaker,
    phone: Boolean(cue.phone),
    text: cue.text,
    startSec: Number(cursorSec.toFixed(3)),
    endSec: Number((cursorSec + dur - 0.15).toFixed(3)), // actual speech end before 150ms pad
    clipEndSec: Number((cursorSec + dur).toFixed(3)),
    pauseAfter: cue.pauseAfter,
  });

  concatList.push(`file '${cleanWav}'`);
  cursorSec += dur;

  if (cue.pauseAfter > 0) {
    const gapWav = path.join(CUES_DIR, `${cue.id}_gap.wav`);
    execSync(
      `ffmpeg -y -hide_banner -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t ${cue.pauseAfter.toFixed(3)} "${gapWav}"`,
      { stdio: "inherit" }
    );
    concatList.push(`file '${gapWav}'`);
    cursorSec += cue.pauseAfter;
  }
}

const listPath = path.join(CUES_DIR, "concat.txt");
fs.writeFileSync(listPath, concatList.join("\n"));

const voiceWav = path.join(OUT_DIR, "voice.wav");
execSync(
  `ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "${listPath}" -c:a pcm_s16le "${voiceWav}"`,
  { stdio: "inherit" }
);

const totalVoiceDur = ffprobeDur(voiceWav);
console.log(`Generated voice.wav: ${totalVoiceDur.toFixed(2)}s across ${CUES.length} cues`);

fs.writeFileSync(
  path.join(SRC_OUT, "cues.json"),
  JSON.stringify({ totalVoiceSec: Number(totalVoiceDur.toFixed(3)), cues: manifest }, null, 2)
);

// Generate music beds (main + calm)
const totalBedSec = Math.ceil(totalVoiceDur + 5.0);
const rawBed = path.join(CUES_DIR, "raw_bed.wav");
execSync(`node "${path.join(PROJECT_ROOT, "scripts/kartun-bed.mjs")}" "${rawBed}" ${totalBedSec}`, { stdio: "inherit" });
execSync(`ffmpeg -y -hide_banner -loglevel error -i "${rawBed}" -af "highpass=f=60,lowpass=f=2400" "${path.join(OUT_DIR, "bed_main.wav")}"`, { stdio: "inherit" });
execSync(`ffmpeg -y -hide_banner -loglevel error -i "${rawBed}" -af "highpass=f=60,lowpass=f=550" "${path.join(OUT_DIR, "bed_calm.wav")}"`, { stdio: "inherit" });
fs.rmSync(rawBed, { force: true });

// Copy benchmark SFX + synthesize steam & printer foley
for (const f of fs.readdirSync(SFX_SRC)) {
  if (f.endsWith(".wav")) fs.copyFileSync(path.join(SFX_SRC, f), path.join(SFX_OUT, f));
}
// Steam hiss (0.45s filtered pink noise burst)
execSync(
  `ffmpeg -y -hide_banner -loglevel error -f lavfi -i "anoisesrc=color=pink:duration=0.45:sample_rate=44100" -ac 2 -af "highpass=f=1800,lowpass=f=6500,afade=t=in:ss=0:d=0.05,afade=t=out:st=0.18:d=0.27,volume=0.5" "${path.join(SFX_OUT, "steam.wav")}"`,
  { stdio: "inherit" }
);
// Printer chatter (0.55s rapid mechanical bursts)
execSync(
  `ffmpeg -y -hide_banner -loglevel error -f lavfi -i "anoisesrc=color=white:duration=0.55:sample_rate=44100" -ac 2 -af "bandpass=f=1600:width_type=h:width=900,tremolo=f=18:d=0.85,afade=t=in:ss=0:d=0.02,afade=t=out:st=0.42:d=0.13,volume=0.55" "${path.join(SFX_OUT, "printer.wav")}"`,
  { stdio: "inherit" }
);

console.log("All audio assets ready in public/microservices/");
