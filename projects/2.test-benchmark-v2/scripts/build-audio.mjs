import { execFileSync, execSync } from "child_process";
import fs from "fs";
import path from "path";

const PIPER = "/Library/Frameworks/Python.framework/Versions/3.12/bin/piper";
const VOICES_DIR = path.resolve("scripts/piper-voices");
const OUT_DIR = path.resolve("public/microservices");
const TMP_DIR = path.join(OUT_DIR, "_tmp_cues");

fs.mkdirSync(TMP_DIR, { recursive: true });

const VOICES = {
  NARRATOR: { model: "en_US-ryan-medium.onnx", lengthScale: "0.94", af: "highpass=f=85" },
  FOUNDER: { model: "en_US-joe-medium.onnx", lengthScale: "0.90", af: "highpass=f=85" },
  MAYA: { model: "en_US-amy-medium.onnx", lengthScale: "0.94", af: "highpass=f=110" },
  BOT: { model: "en_US-danny-low.onnx", lengthScale: "0.88", af: "aecho=0.8:0.75:6:0.35,highpass=f=220" },
};

const CUES = [
  { id: "c01", speaker: "NARRATOR", text: "Startups split simple apps into dozens of microservices.", gapAfter: 0.22 },
  { id: "c02", speaker: "NARRATOR", text: "Because Big Tech made it look free.", gapAfter: 0.42 },
  { id: "c03", speaker: "FOUNDER", text: "How's the one-button login update?", gapAfter: 0.22 },
  { id: "c04", speaker: "MAYA", text: "Waiting on twelve teams. And four queues.", gapAfter: 0.22 },
  { id: "c05", speaker: "FOUNDER", text: "Great! We're scale-ready.", gapAfter: 0.55 },
  { id: "c06", speaker: "NARRATOR", text: "Imagine cooking one burger across twelve separate kitchens.", gapAfter: 0.20 },
  { id: "c07", speaker: "NARRATOR", text: "Every slice of cheese needs a courier.", gapAfter: 0.22 },
  { id: "c08", speaker: "NARRATOR", text: "Latency piles up before users even click.", gapAfter: 0.45 },
  { id: "c09", speaker: "MAYA", text: "Just save one user profile.", gapAfter: 0.22 },
  { id: "c10", speaker: "BOT", text: "Calling Auth. Pinging Billing. Timeout! Retrying all twelve.", gapAfter: 0.28 },
  { id: "c11", speaker: "MAYA", text: "It's one database row!", gapAfter: 0.55 },
  { id: "c12", speaker: "NARRATOR", text: "Amazon Prime Video moved one key service back.", gapAfter: 0.22 },
  { id: "c13", speaker: "NARRATOR", text: "Back into a single monolith.", gapAfter: 0.35 },
  { id: "c14", speaker: "NARRATOR", text: "Their cloud bill dropped ninety percent.", gapAfter: 0.20 },
  { id: "c15", speaker: "FOUNDER", text: "Wait—ninety percent?!", gapAfter: 0.32 },
  { id: "c16", speaker: "NARRATOR", text: "No network hops. Just function calls in memory.", gapAfter: 0.48 },
  { id: "c17", speaker: "NARRATOR", text: "Microservices solve giant team bottlenecks.", gapAfter: 0.20 },
  { id: "c18", speaker: "NARRATOR", text: "Not five-person startups.", gapAfter: 0.45 },
  { id: "c19", speaker: "FOUNDER", text: "How's the new checkout?", gapAfter: 0.22 },
  { id: "c20", speaker: "MAYA", text: "Shipped before lunch. One deploy.", gapAfter: 0.55 },
  { id: "c21", speaker: "FOUNDER", text: "Huh. Basically magic.", gapAfter: 0.0 },
];

const probeDur = (file) => {
  const out = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${file}"`, { encoding: "utf8" });
  return parseFloat(out.trim());
};

const listFile = path.join(TMP_DIR, "concat.txt");
const concatLines = [];
const cueTimings = [];
let cursorSec = 0;

for (const cue of CUES) {
  const cfg = VOICES[cue.speaker];
  const modelPath = path.join(VOICES_DIR, cfg.model);
  if (!fs.existsSync(modelPath)) {
    throw new Error(`Missing Piper model: ${modelPath}`);
  }
  const rawWav = path.join(TMP_DIR, `${cue.id}_raw.wav`);
  const procWav = path.join(TMP_DIR, `${cue.id}.wav`);

  execFileSync(PIPER, ["-m", modelPath, "--length_scale", cfg.lengthScale, "-f", rawWav], {
    input: cue.text + "\n",
    stdio: ["pipe", "inherit", "inherit"],
  });

  // Trim dead leading air, apply character filter, pad 150ms tail so final consonants never clip, normalize speech level
  const afChain = `silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,${cfg.af},apad=pad_dur=0.15,loudnorm=I=-19:TP=-3:LRA=5,aresample=44100`;
  execSync(`ffmpeg -y -hide_banner -loglevel error -i "${rawWav}" -af "${afChain}" -ac 1 -ar 44100 -c:a pcm_s16le "${procWav}"`);

  const durSec = probeDur(procWav);
  // Active speech ends ~0.15s before padded tail ends
  const speechEndSec = cursorSec + Math.max(0.1, durSec - 0.14);
  cueTimings.push({
    id: cue.id,
    speaker: cue.speaker,
    text: cue.text,
    startSec: Number(cursorSec.toFixed(3)),
    endSec: Number(speechEndSec.toFixed(3)),
    paddedEndSec: Number((cursorSec + durSec).toFixed(3)),
  });

  concatLines.push(`file '${procWav}'`);
  cursorSec += durSec;

  if (cue.gapAfter > 0) {
    const gapWav = path.join(TMP_DIR, `${cue.id}_gap.wav`);
    execSync(`ffmpeg -y -hide_banner -loglevel error -f lavfi -i anullsrc=r=44100:cl=mono -t ${cue.gapAfter} -c:a pcm_s16le "${gapWav}"`);
    concatLines.push(`file '${gapWav}'`);
    cursorSec += cue.gapAfter;
  }
}

fs.writeFileSync(listFile, concatLines.join("\n"));
const voiceWav = path.join(TMP_DIR, "voice_full.wav");
const voiceMp3 = path.join(OUT_DIR, "voice.mp3");

execSync(`ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "${listFile}" -c:a pcm_s16le "${voiceWav}"`);
execSync(`ffmpeg -y -hide_banner -loglevel error -i "${voiceWav}" -c:a libmp3lame -b:a 192k "${voiceMp3}"`);

const totalVoiceDur = probeDur(voiceMp3);
fs.writeFileSync(path.join(OUT_DIR, "cues.json"), JSON.stringify({ totalSec: Number(totalVoiceDur.toFixed(3)), cues: cueTimings }, null, 2));

console.log(`Generated ${voiceMp3} (${totalVoiceDur.toFixed(2)}s)`);
console.table(cueTimings.map((c) => ({ id: c.id, speaker: c.speaker, start: c.startSec, end: c.endSec, text: c.text })));
