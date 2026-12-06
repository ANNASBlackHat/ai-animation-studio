import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { pipeline } from "stream/promises";

const PROJECT_ROOT = path.resolve(import.meta.dirname, "..");
const ENV_PATH = path.join(PROJECT_ROOT, ".env");
if (!process.env.ELEVENLABS_API_KEY && fs.existsSync(ENV_PATH)) {
  for (const line of fs.readFileSync(ENV_PATH, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

const OUT_DIR = path.join(PROJECT_ROOT, "public/water-earth");
const CUES_DIR = path.join(OUT_DIR, "cues");
const SRC_OUT = path.join(PROJECT_ROOT, "src/WaterEarth");

fs.mkdirSync(CUES_DIR, { recursive: true });
fs.mkdirSync(SRC_OUT, { recursive: true });

const client = new ElevenLabsClient();
const MODEL_ID = "eleven_v4";

const VOICES = {
  narrator: { voiceId: "JBFqnCBsd6RMkjVDRZzb" }, // George (male, documentary baritone)
  maya: { voiceId: "EXAVITQu4vr4xnSDxMaL" }, // Sarah (female, expressive)
  troy: { voiceId: "TX3LPaxmHKxFdv7VOQHJ" }, // Liam (young male, relatable)
  specialist: { voiceId: "onwK4e9ZLuTAKqWW03F9" }, // Daniel (authoritative / character)
};

// Parse cues directly from PLAN.md
const planText = fs.readFileSync(path.join(PROJECT_ROOT, "PLAN.md"), "utf8");
const CUES = [];
for (const line of planText.split(/\r?\n/)) {
  const m = line.match(/^- \*\*\[.*?\] `((?:N|D|S)[0-9A-Z]+)` \(([^)]+)\):\*\* (.*)$/);
  if (!m) continue;
  const [, id, speaker, text] = m;
  let pauseAfter = speaker === "narrator" ? 0.14 : 0.16;
  if (id === "N091") pauseAfter = 0.45; // True silence drop before verbatim callback
  if (id === "N009" || id === "D008" || id === "D014" || id === "D015B" || id === "D018A" || id === "D023") {
    pauseAfter = 0.24; // Chapter breath
  }
  CUES.push({ id, speaker, text: text.trim(), pauseAfter });
}

console.log(`Parsed ${CUES.length} cues from PLAN.md`);

const ffprobeDur = (file) => {
  const out = execSync(
    `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${file}"`,
    { encoding: "utf8" }
  );
  return parseFloat(out.trim());
};

const manifest = [];
const concatList = [];
let cursorSec = 0;

for (let idx = 0; idx < CUES.length; idx++) {
  const cue = CUES[idx];
  const cfg = VOICES[cue.speaker];
  if (!cfg) throw new Error(`Unknown speaker: ${cue.speaker}`);
  const rawMp3 = path.join(CUES_DIR, `${cue.id}_raw.mp3`);
  const cleanWav = path.join(CUES_DIR, `${cue.id}.wav`);

  if (!fs.existsSync(cleanWav)) {
    console.log(`[${idx + 1}/${CUES.length}] TTS ${cue.id} (${cue.speaker}): ${cue.text}`);
    const audio = await client.textToSpeech.convert(cfg.voiceId, {
      text: cue.text,
      modelId: MODEL_ID,
      outputFormat: "mp3_44100_128",
    });
    await pipeline(Readable.fromWeb(audio), fs.createWriteStream(rawMp3));

    const filters = [
      "silenceremove=start_periods=1:start_duration=0.01:start_threshold=-42dB",
      "areverse",
      "silenceremove=start_periods=1:start_duration=0.01:start_threshold=-42dB",
      "areverse",
    ];
    if (cue.speaker === "specialist") {
      filters.push("highpass=f=75", "equalizer=f=180:t=q:w=1.2:g=2.0");
    } else if (cue.speaker === "maya") {
      filters.push("highpass=f=100");
    } else if (cue.speaker === "troy") {
      filters.push("highpass=f=95");
    } else {
      filters.push("highpass=f=80");
    }
    filters.push("aresample=44100", "loudnorm=I=-19:TP=-3:LRA=4", "apad=pad_dur=0.15");

    execSync(
      `ffmpeg -y -hide_banner -loglevel error -i "${rawMp3}" -ac 2 -ar 44100 -af "${filters.join(",")}" "${cleanWav}"`,
      { stdio: "inherit" }
    );
    fs.rmSync(rawMp3, { force: true });
  }

  const dur = ffprobeDur(cleanWav);
  manifest.push({
    id: cue.id,
    speaker: cue.speaker,
    text: cue.text,
    startSec: Number(cursorSec.toFixed(3)),
    endSec: Number((cursorSec + dur - 0.15).toFixed(3)),
    clipEndSec: Number((cursorSec + dur).toFixed(3)),
    pauseAfter: cue.pauseAfter,
  });

  concatList.push(`file '${cleanWav}'`);
  cursorSec += dur;

  if (cue.pauseAfter > 0) {
    const gapWav = path.join(CUES_DIR, `${cue.id}_gap.wav`);
    if (!fs.existsSync(gapWav)) {
      execSync(
        `ffmpeg -y -hide_banner -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t ${cue.pauseAfter.toFixed(3)} "${gapWav}"`,
        { stdio: "inherit" }
      );
    }
    concatList.push(`file '${gapWav}'`);
    cursorSec += cue.pauseAfter;
  }
}

const concatTxt = path.join(CUES_DIR, "concat.txt");
fs.writeFileSync(concatTxt, concatList.join("\n"));

const voiceWav = path.join(OUT_DIR, "voice.wav");
const voiceMp3 = path.join(OUT_DIR, "voice.mp3");
execSync(`ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "${concatTxt}" -c copy "${voiceWav}"`, { stdio: "inherit" });
execSync(`ffmpeg -y -hide_banner -loglevel error -i "${voiceWav}" -c:a libmp3lame -q:a 2 "${voiceMp3}"`, { stdio: "inherit" });

fs.writeFileSync(path.join(OUT_DIR, "cues.json"), JSON.stringify(manifest, null, 2));

const tsLines = [
  "export type CueSpan = { id: string; speaker: 'narrator' | 'maya' | 'troy' | 'specialist'; startSec: number; endSec: number; text: string };",
  `export const VOICE_DUR = ${cursorSec.toFixed(3)};`,
  "export const CUE_SPANS: CueSpan[] = " +
    JSON.stringify(manifest.map(({ id, speaker, startSec, endSec, text }) => ({ id, speaker, startSec, endSec, text })), null, 2) +
    ";",
  "",
];
fs.writeFileSync(path.join(SRC_OUT, "cues.ts"), tsLines.join("\n"));

console.log(`Generated ElevenLabs (${MODEL_ID}) voice.mp3: ${cursorSec.toFixed(2)}s across ${manifest.length} cues`);
