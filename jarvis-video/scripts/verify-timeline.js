/**
 * Verify the audio timeline against scene boundaries.
 * Simulates buildTimeline() from AudioLayer.tsx.
 */

const audioDurations = require("../src/data/audio-durations.json");

const SCENE_START_FRAMES = [0, 1043, 1785, 2622, 3548, 4225, 5432, 6143, 6882, 7596];
const SCENE_DURATIONS = [1058, 757, 852, 941, 692, 1222, 726, 754, 729, 865];
const SCENE_NAMES = ["Hook","Problem","Solution","Demo","Ecosystem","Market","Roadmap","Business","Competition","Vision"];
const TRANSITION_FRAMES = 15;
const TOTAL_FRAMES = 8461;

const SEGMENTS = [
  { segmentId: "hook-persona", sceneIndex: 0, localStart: 90 },
  { segmentId: "hook-terminal", sceneIndex: 0, localStart: 210 },
  { segmentId: "hook-hud", sceneIndex: 0, localStart: 390 },
  { segmentId: "hook-punchline", sceneIndex: 0, localStart: 480 },
  { segmentId: "problem-title", sceneIndex: 1, localStart: 0 },
  { segmentId: "problem-stats", sceneIndex: 1, localStart: 60 },
  { segmentId: "problem-comparison", sceneIndex: 1, localStart: 240 },
  { segmentId: "problem-hardware", sceneIndex: 1, localStart: 420 },
  { segmentId: "solution-title", sceneIndex: 2, localStart: 0 },
  { segmentId: "solution-flow", sceneIndex: 2, localStart: 90 },
  { segmentId: "solution-triage-levels", sceneIndex: 2, localStart: 270 },
  { segmentId: "demo-title", sceneIndex: 3, localStart: 0 },
  { segmentId: "demo-steps", sceneIndex: 3, localStart: 60 },
  { segmentId: "demo-tech-highlight", sceneIndex: 3, localStart: 420 },
  { segmentId: "ecosystem-openclaw", sceneIndex: 4, localStart: 0 },
  { segmentId: "ecosystem-architecture", sceneIndex: 4, localStart: 120 },
  { segmentId: "ecosystem-advantages", sceneIndex: 4, localStart: 360 },
  { segmentId: "market-title", sceneIndex: 5, localStart: 0 },
  { segmentId: "market-venn", sceneIndex: 5, localStart: 60 },
  { segmentId: "market-timing", sceneIndex: 5, localStart: 300 },
  { segmentId: "market-users", sceneIndex: 5, localStart: 450 },
  { segmentId: "roadmap-title", sceneIndex: 6, localStart: 0 },
  { segmentId: "roadmap-timeline", sceneIndex: 6, localStart: 60 },
  { segmentId: "roadmap-milestones", sceneIndex: 6, localStart: 360 },
  { segmentId: "biz-title", sceneIndex: 7, localStart: 0 },
  { segmentId: "biz-phases", sceneIndex: 7, localStart: 60 },
  { segmentId: "biz-pricing", sceneIndex: 7, localStart: 240 },
  { segmentId: "comp-title", sceneIndex: 8, localStart: 0 },
  { segmentId: "comp-matrix", sceneIndex: 8, localStart: 60 },
  { segmentId: "comp-moats", sceneIndex: 8, localStart: 270 },
  { segmentId: "vision-convergence", sceneIndex: 9, localStart: 0 },
  { segmentId: "vision-quote", sceneIndex: 9, localStart: 180 },
  { segmentId: "vision-cta", sceneIndex: 9, localStart: 360 },
  { segmentId: "vision-end", sceneIndex: 9, localStart: 480 },
];

const durationMap = new Map();
for (const entry of audioDurations) {
  durationMap.set(entry.segmentId, entry.durationFrames);
}

let prevEndFrame = 0;
let issues = 0;

console.log("\n=== Timeline Verification ===\n");

for (let i = 0; i < SEGMENTS.length; i++) {
  const seg = SEGMENTS[i];
  const designedStart = SCENE_START_FRAMES[seg.sceneIndex] + seg.localStart;

  const isNewScene = i === 0 || SEGMENTS[i - 1].sceneIndex !== seg.sceneIndex;
  const sceneMinStart = isNewScene && seg.sceneIndex > 0
    ? SCENE_START_FRAMES[seg.sceneIndex] + TRANSITION_FRAMES
    : 0;

  const startFrame = Math.max(designedStart, prevEndFrame, sceneMinStart);
  const audioFrames = durationMap.get(seg.segmentId) || 150;
  const endFrame = startFrame + audioFrames;

  // Check scene boundary
  const sceneEnd = seg.sceneIndex < 9
    ? SCENE_START_FRAMES[seg.sceneIndex + 1]
    : TOTAL_FRAMES;

  if (isNewScene) {
    console.log(`\n--- Scene ${seg.sceneIndex + 1}: ${SCENE_NAMES[seg.sceneIndex]} [${SCENE_START_FRAMES[seg.sceneIndex]}..${sceneEnd}] ---`);
  }

  const bleed = endFrame > sceneEnd ? endFrame - sceneEnd : 0;
  const status = bleed > 0 ? ` BLEEDS ${bleed}f !!!` : " OK";
  if (bleed > 0) issues++;

  console.log(
    `  ${seg.segmentId.padEnd(26)} start=${String(startFrame).padStart(5)} end=${String(endFrame).padStart(5)}${status}`
  );

  prevEndFrame = endFrame;
}

console.log(`\n=== Summary ===`);
console.log(`Last segment ends: ${prevEndFrame} (video total: ${TOTAL_FRAMES})`);
console.log(`Issues: ${issues}`);
console.log(issues === 0 ? "All segments fit within their scenes!" : `${issues} segments bleed past scene boundaries.`);
