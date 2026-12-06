// Render preview stills (half size) at given times IN SECONDS. Bundles once, so it is much faster than
// calling `remotion still` repeatedly.
// usage: node stills.mjs <CompositionId> <outDir> <sec,sec,...>     (run inside the Remotion project)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "fs";
import path from "path";

const [id, outDir, secsArg] = process.argv.slice(2);
if (!id || !outDir || !secsArg) {
  console.error("usage: node stills.mjs <CompositionId> <outDir> <sec,sec,...>");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });
console.log("bundling...");
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
console.log("bundled:", serveUrl);
const composition = await selectComposition({
  serveUrl,
  id,
  timeoutInMilliseconds: 15000,
  onBrowserLog: (l) => console.log("[browser]", l.type, l.text),
});
console.log("selected:", composition.id);
for (const sec of secsArg.split(",").map(Number)) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(sec * composition.fps));
  const output = path.join(outDir, `t${sec.toFixed(2).padStart(6, "0")}.jpg`);
  await renderStill({ composition, serveUrl, output, frame, imageFormat: "jpeg", jpegQuality: 80, scale: 0.5, timeoutInMilliseconds: 15000 });
  console.log("still", sec, "->", output);
}
