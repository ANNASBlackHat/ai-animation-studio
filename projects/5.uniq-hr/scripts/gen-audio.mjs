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

const OUT_DIR = path.join(PROJECT_ROOT, "public/uniq-hr");
const CUES_DIR = path.join(OUT_DIR, "cues");
const SRC_OUT = path.join(PROJECT_ROOT, "src/UniqHr");

fs.mkdirSync(CUES_DIR, { recursive: true });
fs.mkdirSync(SRC_OUT, { recursive: true });

const client = new ElevenLabsClient();
const MODEL_ID = "eleven_v4";

const VOICES = {
  narrator: { voiceId: "JBFqnCBsd6RMkjVDRZzb" }, // George (male, narrative)
  staff: { voiceId: "EXAVITQu4vr4xnSDxMaL" }, // Sarah (female, expressive)
  boss: { voiceId: "onwK4e9ZLuTAKqWW03F9" }, // Daniel (male, authoritative)
};

// pauseAfter = silence inserted after this cue (in seconds)
const CUES = [
  // 0:00 - 0:06 | HOOK
  { id: "N1", speaker: "narrator", text: "Google pernah mau buktiin manajer itu nggak penting.", pauseAfter: 0.14 },
  { id: "N2", speaker: "narrator", text: "Tapi datanya malah bilang sebaliknya.", pauseAfter: 0.16 },
  { id: "N3", speaker: "narrator", text: "Kok bisa?", pauseAfter: 0.24 },

  // 0:06 - 0:14 | GAG (Callback Anchor)
  { id: "D1", speaker: "staff", text: "Bos nggak jago teknis. Ngapain ada?", pauseAfter: 0.14 },
  { id: "D2", speaker: "boss", text: "Tenang. Aku kan yang paling senior.", pauseAfter: 0.16 },
  { id: "D3", speaker: "staff", text: "Paling senior?!", pauseAfter: 0.24 },

  // 0:14 - 0:27 | BUKTI (Project Oxygen)
  { id: "N4", speaker: "narrator", text: "Tim riset Google bedah ribuan data performa.", pauseAfter: 0.14 },
  { id: "D4", speaker: "staff", text: "Terus, skill teknis ranking berapa?", pauseAfter: 0.14 },
  { id: "N5", speaker: "narrator", text: "Dari delapan perilaku manajer terbaik.", pauseAfter: 0.14 },
  { id: "N6", speaker: "narrator", text: "Skill teknis justru ranking delapan. Paling buncit.", pauseAfter: 0.16 },
  { id: "D5", speaker: "boss", text: "Hah? Ranking delapan?!", pauseAfter: 0.22 },

  // 0:27 - 0:39 | KENAPA INI PINTAR (Central Metaphor)
  { id: "N7", speaker: "narrator", text: "Nomor satu itu jadi coach yang baik.", pauseAfter: 0.12 },
  { id: "N8", speaker: "narrator", text: "Mau dengar, ngarahin, bukan cuma nyuruh.", pauseAfter: 0.16 },
  { id: "N9", speaker: "narrator", text: "Dan cara ngukurnya? Bukan bos nilai diri sendiri.", pauseAfter: 0.14 },
  { id: "N10", speaker: "narrator", text: "Tapi cermin tiga ratus enam puluh derajat dari timnya.", pauseAfter: 0.22 },

  // 0:39 - 0:47 | TWIST
  { id: "S1", speaker: "boss", text: "Eh, nilai dari anak buahku kok segini?", pauseAfter: 0.14 },
  { id: "N11", speaker: "narrator", text: "Begitu lihat feedback jujur, manajer berubah.", pauseAfter: 0.14 },
  { id: "N12", speaker: "narrator", text: "Bukan bosnya yang salah. Sistem feedback-nya.", pauseAfter: 0.24 },

  // 0:47 - 1:05 | REVEAL + CALLBACK + CTA
  { id: "N13", speaker: "narrator", text: "Tapi kamu nggak perlu jadi Google.", pauseAfter: 0.12 },
  { id: "N14", speaker: "narrator", text: "Kantor kecil juga bisa punya cermin yang sama.", pauseAfter: 0.14 },
  { id: "N15", speaker: "narrator", text: "Tiga ratus enam puluh review, KPI, absensi. Satu sistem.", pauseAfter: 0.14 },
  { id: "N16", speaker: "narrator", text: "UNIQ HR System.", pauseAfter: 0.20 },
  { id: "D6", speaker: "staff", text: "Bos nggak jago teknis. Ngapain ada?", pauseAfter: 0.14 },
  { id: "D7", speaker: "boss", text: "Tenang. Aku kan yang paling senior.", pauseAfter: 0.12 },
  { id: "D8", speaker: "boss", text: "Tapi sekarang aku dengerin feedback tim.", pauseAfter: 0.45 }, // TRUE SILENCE DROP window
  { id: "N17", speaker: "narrator", text: "Gratis tiga bulan sistem HR. Satu platform, kontrol tak terbatas.", pauseAfter: 0.10 },
];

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

for (const cue of CUES) {
  const cfg = VOICES[cue.speaker];
  const rawMp3 = path.join(CUES_DIR, `${cue.id}_raw.mp3`);
  const cleanWav = path.join(CUES_DIR, `${cue.id}.wav`);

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
  if (cue.speaker === "boss") {
    filters.push("highpass=f=75", "equalizer=f=180:t=q:w=1.2:g=2.0");
  } else if (cue.speaker === "staff") {
    filters.push("highpass=f=100");
  } else {
    filters.push("highpass=f=80");
  }
  filters.push("aresample=44100", "loudnorm=I=-19:TP=-3:LRA=4", "apad=pad_dur=0.15");

  execSync(
    `ffmpeg -y -hide_banner -loglevel error -i "${rawMp3}" -ac 2 -ar 44100 -af "${filters.join(",")}" "${cleanWav}"`,
    { stdio: "inherit" }
  );
  fs.rmSync(rawMp3, { force: true });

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
    execSync(
      `ffmpeg -y -hide_banner -loglevel error -f lavfi -i anullsrc=r=44100:cl=stereo -t ${cue.pauseAfter.toFixed(3)} "${gapWav}"`,
      { stdio: "inherit" }
    );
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
  "export type CueSpan = { id: string; speaker: 'narrator' | 'staff' | 'boss'; startSec: number; endSec: number; text: string };",
  `export const VOICE_DUR = ${cursorSec.toFixed(3)};`,
  "export const CUE_SPANS: CueSpan[] = " + JSON.stringify(manifest.map(({ id, speaker, startSec, endSec, text }) => ({ id, speaker, startSec, endSec, text })), null, 2) + ";",
  "",
];
fs.writeFileSync(path.join(SRC_OUT, "cues.ts"), tsLines.join("\n"));

console.log(`Generated ElevenLabs (${MODEL_ID}) voice.mp3: ${cursorSec.toFixed(2)}s across ${manifest.length} cues`);
manifest.forEach((m) => console.log(`  ${m.id.padEnd(3)} [${m.speaker.padEnd(8)}] ${m.startSec.toFixed(2)}s -> ${m.endSec.toFixed(2)}s : ${m.text}`));
