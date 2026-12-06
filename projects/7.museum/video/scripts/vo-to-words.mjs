// Convert a faster-whisper style vo.json ({words:[{word,start,end,confidence}]}) into the
// compact words.json used by timing.ts / isSpeaking(): [{text, startMs, endMs}].
// usage: node scripts/vo-to-words.mjs ../vo.json src/Museum/words.json
import fs from "fs";

const [inp, out] = process.argv.slice(2);
if (!inp || !out) {
  console.error("usage: node scripts/vo-to-words.mjs <vo.json> <words.json>");
  process.exit(1);
}
const d = JSON.parse(fs.readFileSync(inp, "utf8"));
const raw = Array.isArray(d) ? d : d.words || [];
const words = raw
  .filter((w) => (w.word ?? w.text ?? "").trim().length > 0)
  .map((w) => ({
    text: String(w.word ?? w.text).trim(),
    startMs: Math.round((w.start ?? w.startMs / 1000) * 1000),
    endMs: Math.round((w.end ?? w.endMs / 1000) * 1000),
  }));
fs.writeFileSync(out, JSON.stringify(words, null, 1));
console.log(`wrote ${out}: ${words.length} words, span 0 -> ${(words.at(-1)?.endMs ?? 0) / 1000}s`);
