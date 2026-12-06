// Multi-voice Piper neural TTS + ffmpeg character acoustic processing + exact cue assembly
// usage: node scripts/gen-microservices-audio.mjs
import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const VOICE_DIR = path.join(ROOT, "scripts/piper-voices");
const OUT_DIR = path.join(ROOT, "public/microservices");
const TMP_DIR = path.join(ROOT, "scripts/_tmp_tts");
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const VOICES = {
  narrator: {
    model: path.join(VOICE_DIR, "en_US-ryan-medium.onnx"),
    lengthScale: 0.84,
    af: "silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,highpass=f=85,equalizer=f=3200:t=q:w=1.5:g=2,dynaudnorm=f=150:g=11:p=0.9",
  },
  ceo: {
    model: path.join(VOICE_DIR, "en_GB-alan-medium.onnx"),
    lengthScale: 0.86,
    af: "silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,asetrate=22050*0.92,aresample=22050,atempo=1.087,equalizer=f=220:t=q:w=1.5:g=2.5,dynaudnorm=f=150:g=11:p=0.9",
  },
  founder: {
    model: path.join(VOICE_DIR, "en_US-joe-medium.onnx"),
    lengthScale: 0.83,
    af: "silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,asetrate=22050*1.05,aresample=22050,atempo=0.952,equalizer=f=2400:t=q:w=1.5:g=2,dynaudnorm=f=150:g=11:p=0.9",
  },
  maya: {
    model: path.join(VOICE_DIR, "en_US-amy-medium.onnx"),
    lengthScale: 0.82,
    af: "silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,highpass=f=120,equalizer=f=3600:t=q:w=1.5:g=1.5,dynaudnorm=f=150:g=11:p=0.9",
  },
  packet: {
    model: path.join(VOICE_DIR, "en_US-joe-medium.onnx"),
    lengthScale: 0.78,
    af: "silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,silenceremove=start_periods=1:start_threshold=-45dB:detection=peak,areverse,asetrate=22050*1.12,aresample=22050,atempo=0.92,highpass=f=320,lowpass=f=3600,aecho=0.8:0.88:12:0.42,flanger=delay=2:depth=2:regen=30:speed=1.4,dynaudnorm=f=150:g=11:p=0.9",
  },
};

// Script cues with gapBefore (seconds of silence before this cue, voice-relative)
const SCRIPT = [
  { id: "01", speaker: "narrator", gapBefore: 0.0, text: "Startups spent a decade splitting every app into forty tiny microservices." },
  { id: "02", speaker: "ceo", gapBefore: 0.2, text: "How fast is our new architecture?" },
  { id: "03", speaker: "maya", gapBefore: 0.14, text: "Totally decoupled, sir. It barely runs." },
  { id: "04", speaker: "narrator", gapBefore: 0.28, text: "Now? They're jamming them back together." },
  { id: "05", speaker: "narrator", gapBefore: 0.28, text: "Teams saw Netflix run hundreds of services and copied the blueprint, even with five engineers and ten users." },
  { id: "06", speaker: "founder", gapBefore: 0.2, text: "Why is a login taking two seconds?" },
  { id: "07", speaker: "maya", gapBefore: 0.14, text: "Because the oven has to mail the cheese." },
  { id: "08", speaker: "narrator", gapBefore: 0.28, text: "Inside one codebase, calling a function takes nanoseconds. Across microservices, every step needs network hops." },
  { id: "09", speaker: "packet", gapBefore: 0.18, text: "Checking auth! Calling billing! Waiting on audit! Oops, timeout, retrying!" },
  { id: "10", speaker: "maya", gapBefore: 0.14, text: "And the cloud bill just doubled." },
  { id: "11", speaker: "narrator", gapBefore: 0.28, text: "Prime Video merged microservices back into a monolith and cut infrastructure costs by ninety percent overnight." },
  { id: "12", speaker: "founder", gapBefore: 0.2, text: "Wait. Monoliths aren't illegal?" },
  { id: "13", speaker: "maya", gapBefore: 0.14, text: "No. They're just boring. And fast." },
  { id: "14", speaker: "narrator", gapBefore: 0.28, text: "Microservices solve thousand-engineer politics, not startup speed. One clean modular monolith ships faster every time." },
  { id: "15", speaker: "ceo", gapBefore: 0.24, text: "How fast is our new monolith?" },
  { id: "16", speaker: "maya", gapBefore: 0.42, text: "Still boring, sir. Everything works." },
];

const durOf = (wavPath) => {
  const out = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${wavPath}"`, { encoding: "utf8" });
  return parseFloat(out.trim());
};

const parts = [];
const cues = [];
let cursor = 0;

for (const item of SCRIPT) {
  const cfg = VOICES[item.speaker];
  const rawWav = path.join(TMP_DIR, `${item.id}_raw.wav`);
  const procWav = path.join(TMP_DIR, `${item.id}_proc.wav`);

  // Generate raw speech via piper
  execSync(`python3 -m piper -m "${cfg.model}" --length-scale ${cfg.lengthScale} -f "${rawWav}"`, {
    input: item.text,
    stdio: ["pipe", "ignore", "pipe"],
  });

  // Process character filter + normalize to 44100 Hz stereo-ready mono -> stereo for uniform concat
  execSync(`ffmpeg -y -hide_banner -loglevel error -i "${rawWav}" -af "${cfg.af},volume=-1.5dB" -ar 44100 -ac 2 -c:a pcm_s16le "${procWav}"`);

  const d = durOf(procWav);
  if (item.gapBefore > 0) {
    const gapWav = path.join(TMP_DIR, `${item.id}_gap.wav`);
    execSync(`ffmpeg -y -hide_banner -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t ${item.gapBefore} -c:a pcm_s16le "${gapWav}"`);
    parts.push(gapWav);
    cursor += item.gapBefore;
  }

  const start = Number(cursor.toFixed(3));
  cursor += d;
  const end = Number(cursor.toFixed(3));
  parts.push(procWav);
  cues.push({ id: item.id, speaker: item.speaker, start, end, dur: Number(d.toFixed(3)), text: item.text });
  console.log(`${item.id} [${item.speaker.padEnd(8)}] ${start.toFixed(2)}s -> ${end.toFixed(2)}s (${d.toFixed(2)}s): ${item.text}`);
}

const concatList = path.join(TMP_DIR, "concat.txt");
fs.writeFileSync(concatList, parts.map((p) => `file '${p}'`).join("\n"));

const voiceWav = path.join(TMP_DIR, "voice_full.wav");
const voiceMp3 = path.join(OUT_DIR, "voice.mp3");
execSync(`ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "${concatList}" -c:a pcm_s16le "${voiceWav}"`);
execSync(`ffmpeg -y -hide_banner -loglevel error -i "${voiceWav}" -af "loudnorm=I=-18:TP=-2.0:LRA=4" -c:a libmp3lame -b:a 192k "${voiceMp3}"`);

const totalVoiceDur = durOf(voiceMp3);
fs.writeFileSync(path.join(OUT_DIR, "cues.json"), JSON.stringify({ totalVoiceDur, cues }, null, 2));

// Cleanup temp wavs
fs.rmSync(TMP_DIR, { recursive: true, force: true });

// Generate matching music bed (VO 0.6s + voice + 2.0s tail)
const bedSecs = Math.ceil(0.6 + totalVoiceDur + 2.5);
execSync(`node scripts/kartun-bed.mjs "${path.join(OUT_DIR, "bed.wav")}" ${bedSecs}`, { stdio: "inherit" });
console.log(`\nTotal voice duration: ${totalVoiceDur.toFixed(2)}s | Music bed: ${bedSecs}s`);
