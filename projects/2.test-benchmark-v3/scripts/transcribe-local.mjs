import { toCaptions, transcribe } from "@remotion/install-whisper-cpp";
import { execSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";

const [input, outJson, lang = "en", model = "small"] = process.argv.slice(2);
const dir = path.resolve(process.env.WHISPER_DIR || path.join(os.homedir(), ".whisper-kartun"));
const wav = path.resolve(path.join(path.dirname(outJson), "_voice16k.wav"));
execSync(`ffmpeg -y -hide_banner -loglevel error -i "${path.resolve(input)}" -ar 16000 -ac 1 -c:a pcm_s16le "${wav}"`, { stdio: "inherit" });

const out = await transcribe({
  inputPath: wav,
  whisperPath: dir,
  whisperCppVersion: "1.5.5",
  model,
  tokenLevelTimestamps: true,
  language: lang,
  splitOnWord: true,
});
const { captions } = toCaptions({ whisperCppOutput: out });
const words = captions.map((c) => ({ text: c.text.trim(), startMs: c.startMs, endMs: c.endMs })).filter((w) => w.text);
fs.writeFileSync(path.resolve(outJson), JSON.stringify(words, null, 1));
fs.rmSync(wav, { force: true });
fs.rmSync("tmp.json", { force: true });
console.log(`wrote ${outJson} (${words.length} words)`);
