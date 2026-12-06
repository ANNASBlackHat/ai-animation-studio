// Voice over via the ElevenLabs API WITH word timestamps (no whisper needed).
// usage:
//   ELEVENLABS_API_KEY=... node tts-elevenlabs.mjs --text naskah.txt --voice <voice_id> --out public/<slug> [--model eleven_multilingual_v2]
// writes <out>/voice.mp3 and <out>/words.json  ([{ text, startMs, endMs }], same shape as the whisper script)
import fs from "fs";
import path from "path";

const arg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > 0 ? process.argv[i + 1] : d;
};
const key = process.env.ELEVENLABS_API_KEY;
const textFile = arg("text");
const voice = arg("voice");
const outDir = path.resolve(arg("out", "public/berita"));
const model = arg("model", "eleven_multilingual_v2");
if (!key || !textFile || !voice) {
  console.error("Need ELEVENLABS_API_KEY env, --text <file> and --voice <voice_id>.");
  process.exit(1);
}
const text = fs.readFileSync(textFile, "utf8").trim();
fs.mkdirSync(outDir, { recursive: true });

const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`, {
  method: "POST",
  headers: { "xi-api-key": key, "Content-Type": "application/json" },
  body: JSON.stringify({
    text,
    model_id: model,
    voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true },
  }),
});
if (!res.ok) {
  console.error("ElevenLabs error", res.status, await res.text());
  process.exit(1);
}
const data = await res.json();
fs.writeFileSync(path.join(outDir, "voice.mp3"), Buffer.from(data.audio_base64, "base64"));

// characters -> words
const al = data.alignment || data.normalized_alignment;
const words = [];
let cur = null;
al.characters.forEach((ch, i) => {
  const s = al.character_start_times_seconds[i];
  const e = al.character_end_times_seconds[i];
  if (/\s/.test(ch)) {
    if (cur) words.push(cur);
    cur = null;
    return;
  }
  if (!cur) cur = { text: "", startMs: Math.round(s * 1000), endMs: 0 };
  cur.text += ch;
  cur.endMs = Math.round(e * 1000);
});
if (cur) words.push(cur);
fs.writeFileSync(path.join(outDir, "words.json"), JSON.stringify(words, null, 1));
console.log(`wrote ${path.join(outDir, "voice.mp3")} and words.json (${words.length} words, ${(words.at(-1)?.endMs / 1000).toFixed(2)} s)`);
console.log(words.map((w) => `${(w.startMs / 1000).toFixed(2)} ${w.text}`).join("\n"));
