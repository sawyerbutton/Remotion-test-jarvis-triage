/**
 * Measure actual duration of all TTS audio files using ffprobe.
 * Outputs a JSON mapping: segmentId → { durationSec, durationFrames, allocatedFrames, overflow }
 *
 * Usage: node scripts/measure-audio.js
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const TTS_DIR = path.join(__dirname, "..", "public", "audio", "tts");
const OUT_PATH = path.join(__dirname, "..", "src", "data", "audio-durations.json");
const FPS = 30;

const VOICE_SCRIPT = require("../src/data/voiceover-script.json");

// Scene start frames — will be recalculated dynamically
const SCENE_STARTS = [0, 1043, 1785, 2622, 3548, 4225, 5432, 6143, 6882, 7596];

/**
 * Get accurate MP3 duration using ffprobe.
 */
function getMp3Duration(filePath) {
  const output = execSync(
    `ffprobe -v error -show_entries format=duration -of csv=p=0 "${filePath}"`
  ).toString().trim();
  return parseFloat(output);
}

// Build segment info with allocated frames from the script
const segments = [];
const sceneMap = {
  "scene-01-hook": 0, "scene-02-problem": 1, "scene-03-solution": 2,
  "scene-04-how-it-works": 3, "scene-05-ecosystem": 4, "scene-06-market": 5,
  "scene-07-roadmap": 6, "scene-08-business-model": 7,
  "scene-09-competition": 8, "scene-10-vision": 9,
};

for (const scene of VOICE_SCRIPT.scenes) {
  const sceneIndex = sceneMap[scene.sceneId];
  for (const seg of scene.segments) {
    if (!seg.narration || seg.narration.trim() === "") continue;

    const [startStr, endStr] = seg.frameRange.split("-");
    const localStart = parseInt(startStr);
    const localEnd = parseInt(endStr);
    const allocatedFrames = localEnd - localStart + 1;
    const globalStart = SCENE_STARTS[sceneIndex] + localStart;

    const filePath = path.join(TTS_DIR, `${seg.segmentId}.mp3`);
    if (!fs.existsSync(filePath)) {
      console.error(`Missing: ${filePath}`);
      continue;
    }

    const durationSec = getMp3Duration(filePath);
    const durationFrames = Math.ceil(durationSec * FPS);

    segments.push({
      segmentId: seg.segmentId,
      sceneIndex,
      localStart,
      localEnd,
      globalStart,
      allocatedFrames,
      durationSec: Math.round(durationSec * 100) / 100,
      durationFrames,
      overflow: durationFrames - allocatedFrames,
    });
  }
}

// Report
console.log("\n=== TTS Duration Analysis (ffprobe) ===\n");
console.log("Segment                     | Audio(s) | Frames | Alloc | Overflow");
console.log("----------------------------|----------|--------|-------|--------");

let totalOverflow = 0;
for (const s of segments) {
  const flag = s.overflow > 0 ? " !!!" : "";
  console.log(
    `${s.segmentId.padEnd(28)}| ${s.durationSec.toFixed(1).padStart(7)}s | ${String(s.durationFrames).padStart(6)} | ${String(s.allocatedFrames).padStart(5)} | ${String(s.overflow).padStart(6)}${flag}`
  );
  if (s.overflow > 0) totalOverflow += s.overflow;
}

console.log(`\nTotal overflow: ${totalOverflow} frames (${(totalOverflow / FPS).toFixed(1)}s)`);
console.log(`Overflowing segments: ${segments.filter(s => s.overflow > 0).length} / ${segments.length}`);

// Write JSON for AudioLayer to consume
fs.writeFileSync(OUT_PATH, JSON.stringify(segments, null, 2));
console.log(`\nDuration data saved to: ${OUT_PATH}`);
