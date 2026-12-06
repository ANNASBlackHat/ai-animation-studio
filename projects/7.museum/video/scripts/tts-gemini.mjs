// Gemini 2.5 Flash Preview TTS -> WAV. Reads GEMINI_API_KEY from a .env up the tree.
// usage: node scripts/tts-gemini.mjs --text "..." --voice Charon --instruct "..." --out out.wav
//        node scripts/tts-gemini.mjs --in "script.txt" --voice Orus --out out.wav
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";

const flags = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith("--")) flags[a.slice(2)] = process.argv[i + 1]?.startsWith("--") ? true : process.argv[++i];
}
const text = flags.in ? fs.readFileSync(flags.in, "utf8") : flags.text;
if (!text) {
  console.error("need --text or --in");
  process.exit(1);
}
const voice = flags.voice || "Charon";
const model = flags.model || "gemini-2.5-flash-preview-tts";
const out = flags.out || "out.wav";
const instruct = flags.instruct ? `${flags.instruct}\n\n` : "";

function findKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    const p = path.join(dir, ".env");
    if (fs.existsSync(p)) {
      const m = fs.readFileSync(p, "utf8").match(/^GEMINI_API_KEY=(.*)$/m);
      if (m) return m[1].trim().replace(/['"]/g, "");
    }
    dir = path.dirname(dir);
  }
  return null;
}
const key = findKey();
if (!key) {
  console.error("no GEMINI_API_KEY found");
  process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
const body = {
  contents: [{ parts: [{ text: instruct + text }] }],
  generationConfig: {
    responseModalities: ["AUDIO"],
    speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
  },
};

const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
if (!res.ok) {
  console.error("HTTP", res.status, (await res.text()).slice(0, 400));
  process.exit(1);
}
const json = await res.json();
const part = json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
if (!part) {
  console.error("no audio in response", JSON.stringify(json).slice(0, 400));
  process.exit(1);
}
const mime = part.inlineData.mimeType || "audio/L16;codec=pcm;rate=24000";
const rate = Number((mime.match(/rate=(\d+)/) || [, "24000"])[1]);
const pcm = Buffer.from(part.inlineData.data, "base64");
const r = spawnSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "s16le", "-ar", String(rate), "-ac", "1", "-i", "-", out], {
  input: pcm,
  stdio: ["pipe", "inherit", "inherit"],
});
if (r.status !== 0) process.exit(r.status || 1);
console.log(`wrote ${out} (voice=${voice}, ${pcm.length} bytes @ ${rate}Hz)`);
