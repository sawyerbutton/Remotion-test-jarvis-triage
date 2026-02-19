const { execSync } = require("child_process");
const path = require("path");
const audioDurations = require("../src/data/audio-durations.json");

const TTS_DIR = path.join(__dirname, "..", "public", "audio", "tts");

console.log("Segment                     | Est(s)  | Real(s) | Est(f) | Real(f) | Diff");
console.log("----------------------------|---------|---------|--------|---------|------");

let totalEst = 0, totalReal = 0;
for (const entry of audioDurations) {
  const filePath = path.join(TTS_DIR, `${entry.segmentId}.mp3`);
  const realSec = parseFloat(
    execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${filePath}"`).toString().trim()
  );
  const realFrames = Math.ceil(realSec * 30);
  const diff = realFrames - entry.durationFrames;
  totalEst += entry.durationFrames;
  totalReal += realFrames;
  const flag = diff > 5 ? " !!!" : "";
  console.log(
    `${entry.segmentId.padEnd(28)}| ${entry.durationSec.toFixed(1).padStart(6)} | ${realSec.toFixed(1).padStart(6)} | ${String(entry.durationFrames).padStart(6)} | ${String(realFrames).padStart(7)} | ${String(diff).padStart(5)}${flag}`
  );
}
console.log(`\nTotal estimated: ${totalEst}f  Total real: ${totalReal}f  Diff: ${totalReal - totalEst}f (${((totalReal - totalEst) / 30).toFixed(1)}s)`);
