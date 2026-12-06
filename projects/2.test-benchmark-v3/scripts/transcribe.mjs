// Word timestamps for ANY voice-over file (ElevenLabs download, own recording, ...) with whisper.cpp.
// Installs whisper.cpp + the model on first run (into WHISPER_DIR or ~/.whisper-kartun).
// usage: node transcribe.mjs <voice.mp3|wav> <words.json> [lang=id] [model=small]
// Run from the Remotion project folder (needs @remotion/install-whisper-cpp and the remotion CLI).
import { downloadWhisperModel, installWhisperCpp, toCaptions, transcribe } from "@remotion/install-whisper-cpp";
import { execSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";

const [input, outJson, lang = "id", model = process.env.WHISPER_MODEL || "small"] = process.argv.slice(2);
if (!input || !outJson) {
  console.error("usage: node transcribe.mjs <audio> <words.json> [lang] [model]");
  process.exit(1);
}
const dir = path.resolve(process.env.WHISPER_DIR || path.join(os.homedir(), ".whisper-kartun"));
const version = "1.5.5";
await installWhisperCpp({ to: dir, version });
await downloadWhisperModel({ model, folder: dir });

// whisper.cpp needs 16 kHz mono wav and ABSOLUTE paths
const wav = path.resolve(path.join(path.dirname(outJson), "_voice16k.wav"));
execSync(`npx remotion ffmpeg -y -hide_banner -loglevel error -i "${path.resolve(input)}" -ar 16000 -ac 1 -c:a pcm_s16le "${wav}"`, { stdio: "inherit" });

const out = await transcribe({
  inputPath: wav,
  whisperPath: dir,
  whisperCppVersion: version,
  model,
  tokenLevelTimestamps: true,
  language: lang,
  splitOnWord: true,
});
const { captions } = toCaptions({ whisperCppOutput: out });
const words = captions.map((c) => ({ text: c.text.trim(), startMs: c.startMs, endMs: c.endMs })).filter((w) => w.text);
fs.writeFileSync(path.resolve(outJson), JSON.stringify(words, null, 1));
fs.rmSync(wav, { force: true });
fs.rmSync("tmp.json", { force: true }); // whisper.cpp leaves its raw output in the cwd
console.log(words.map((w) => `${(w.startMs / 1000).toFixed(2)} ${w.text}`).join("\n"));
console.log(`\nwrote ${outJson} (${words.length} words). NOTE: whisper start times lag ~0.1-0.3 s after a pause; correct them with pauses.mjs.`);
