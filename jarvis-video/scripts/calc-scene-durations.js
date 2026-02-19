/**
 * Calculate required scene durations based on actual TTS audio lengths.
 *
 * For each scene, simulate the sequential audio placement and determine
 * the minimum scene duration needed to fit all audio without overlap.
 */

const audioDurations = require("../src/data/audio-durations.json");

const FPS = 30;
const TRANSITION_FRAMES = 15;
const GAP_FRAMES = 8; // small gap between segments for breathing room

// Original scene durations (in frames, from TransitionSeries)
const ORIGINAL_DURATIONS = [585, 600, 540, 600, 540, 600, 510, 480, 480, 600];

const SCENE_NAMES = [
  "Hook", "Problem", "Solution", "Demo", "Ecosystem",
  "Market", "Roadmap", "Business", "Competition", "Vision"
];

// Group segments by scene
const sceneSegments = {};
for (const seg of audioDurations) {
  if (!sceneSegments[seg.sceneIndex]) sceneSegments[seg.sceneIndex] = [];
  sceneSegments[seg.sceneIndex].push(seg);
}

console.log("\n=== Scene Duration Calculator ===\n");
console.log("Scene               | Original | Audio Needed | New Duration | Change");
console.log("--------------------|----------|-------------|-------------|-------");

const newDurations = [];
let totalOriginal = 0;
let totalNew = 0;

for (let i = 0; i < 10; i++) {
  const segs = sceneSegments[i] || [];
  const origDuration = ORIGINAL_DURATIONS[i];

  // Simulate sequential placement within this scene
  let cursor = 0; // where the next segment can start (local frame)

  for (const seg of segs) {
    // Each segment starts at the later of: its designed local start, or after previous ends
    const start = Math.max(seg.localStart, cursor);
    cursor = start + seg.durationFrames + GAP_FRAMES;
  }

  // Audio needs at least 'cursor' frames (minus the last gap)
  const audioNeeded = cursor > 0 ? cursor - GAP_FRAMES : 0;

  // New duration is the max of original and audio needed, plus a small buffer
  const newDuration = Math.max(origDuration, audioNeeded + 30); // 30 frame buffer at end

  newDurations.push(newDuration);
  totalOriginal += origDuration;
  totalNew += newDuration;

  const change = newDuration - origDuration;
  const changeStr = change > 0 ? `+${change}` : String(change);

  console.log(
    `${(i + 1 + ". " + SCENE_NAMES[i]).padEnd(20)}| ${String(origDuration).padStart(7)}f | ${String(audioNeeded).padStart(10)}f | ${String(newDuration).padStart(10)}f | ${changeStr.padStart(6)}f`
  );
}

// Calculate effective total with transitions
const transitionCount = 9;
const effectiveOriginal = totalOriginal - transitionCount * TRANSITION_FRAMES;
const effectiveNew = totalNew - transitionCount * TRANSITION_FRAMES;

console.log(`\nOriginal total: ${totalOriginal}f (effective: ${effectiveOriginal}f = ${(effectiveOriginal / FPS).toFixed(1)}s)`);
console.log(`New total:      ${totalNew}f (effective: ${effectiveNew}f = ${(effectiveNew / FPS).toFixed(1)}s)`);
console.log(`Increase:       ${totalNew - totalOriginal}f = ${((totalNew - totalOriginal) / FPS).toFixed(1)}s`);

// Calculate new scene start frames
console.log("\n--- New SCENE_START_FRAMES ---");
let sceneStart = 0;
const startFrames = [];
for (let i = 0; i < 10; i++) {
  startFrames.push(sceneStart);
  console.log(`  Scene ${String(i + 1).padStart(2)}: ${sceneStart} (${SCENE_NAMES[i]})`);
  // Next scene starts at current + duration - transition overlap
  sceneStart += newDurations[i] - TRANSITION_FRAMES;
}

console.log(`\n  const SCENE_START_FRAMES = [${startFrames.join(", ")}];`);
console.log(`  Total frames: ${effectiveNew}`);
console.log(`\n--- New TransitionSeries durations ---`);
console.log(`  const SCENE_DURATIONS = [${newDurations.join(", ")}];`);
