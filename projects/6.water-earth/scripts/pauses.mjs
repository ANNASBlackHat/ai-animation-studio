// Lists the pauses in a voice-over (silence >= 0.3 s) so scene cuts and word cues land exactly.
// The word right after a pause starts at that pause's END time.
// usage: node pauses.mjs <voice.mp3> [thresholdDb=-40] [minSec=0.3]   (run inside the Remotion project)
import { spawnSync } from "child_process";
import path from "path";

const [input, db = "-40", min = "0.3"] = process.argv.slice(2);
const r = spawnSync(`npx remotion ffmpeg -hide_banner -i "${path.resolve(input)}" -af silencedetect=n=${db}dB:d=${min} -f null -`, { shell: true, encoding: "utf8" });
const txt = (r.stderr || "") + (r.stdout || "");
const starts = [...txt.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]);
const ends = [...txt.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
const dur = txt.match(/Duration: (\d+):(\d+):([\d.]+)/);
if (dur) console.log(`duration ${(+dur[1] * 3600 + +dur[2] * 60 + +dur[3]).toFixed(2)} s`);
starts.forEach((s, i) => console.log(`pause ${s.toFixed(2)} -> ${(ends[i] ?? NaN).toFixed(2)}  (${((ends[i] ?? s) - s).toFixed(2)} s)`));
if (!starts.length) console.log("no pauses found (try a higher threshold, e.g. -35)");
