/**
 * Calculate the correct visual Sequence timing for each scene component,
 * based on actual audio start/end times.
 *
 * For each segment, the visual should:
 * - Appear 10 frames before its audio starts (visual entrance lead)
 * - Stay visible until the next segment's audio starts (or scene ends)
 */

const audioDurations = require("../src/data/audio-durations.json");

const SCENE_START_FRAMES = [0, 1043, 1785, 2622, 3548, 4225, 5432, 6143, 6882, 7596];
const SCENE_DURATIONS = [1058, 757, 852, 941, 692, 1222, 726, 754, 729, 865];
const SCENE_NAMES = ["Hook","Problem","Solution","Demo","Ecosystem","Market","Roadmap","Business","Competition","Vision"];
const TRANSITION_FRAMES = 15;
const VISUAL_LEAD = 10; // frames before audio starts to show visual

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

// Build audio timeline (same logic as AudioLayer buildTimeline)
const durationMap = new Map();
for (const entry of audioDurations) {
  durationMap.set(entry.segmentId, entry.durationFrames);
}

let prevEndFrame = 0;
const audioTimeline = [];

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

  audioTimeline.push({
    segmentId: seg.segmentId,
    sceneIndex: seg.sceneIndex,
    globalStart: startFrame,
    globalEnd: endFrame,
    audioFrames,
  });

  prevEndFrame = endFrame;
}

// Now compute visual timing for each scene
console.log("\n=== Visual Sequence Timing (per scene) ===\n");

for (let s = 0; s < 10; s++) {
  const sceneStart = SCENE_START_FRAMES[s];
  const sceneDuration = SCENE_DURATIONS[s];
  const sceneSegs = audioTimeline.filter(t => t.sceneIndex === s);

  console.log(`\n--- Scene ${s + 1}: ${SCENE_NAMES[s]} (duration=${sceneDuration}) ---`);

  // Also include hook-time (no audio) for Scene 01
  if (s === 0) {
    console.log(`  hook-time:        from=0,   duration=90  (no audio, visual only)`);
  }

  for (let j = 0; j < sceneSegs.length; j++) {
    const seg = sceneSegs[j];
    const relStart = seg.globalStart - sceneStart;
    const relEnd = seg.globalEnd - sceneStart;

    // Visual appears VISUAL_LEAD frames before audio (but not before 0 or scene transition)
    const visualFrom = Math.max(relStart - VISUAL_LEAD, s > 0 ? TRANSITION_FRAMES : 0);

    // Visual lasts until next segment starts (or scene ends)
    let visualEnd;
    if (j < sceneSegs.length - 1) {
      const nextSeg = sceneSegs[j + 1];
      const nextRelStart = nextSeg.globalStart - sceneStart;
      visualEnd = nextRelStart;
    } else {
      visualEnd = sceneDuration;
    }

    const visualDuration = visualEnd - visualFrom;

    // Where in the visual Sequence the audio starts/ends (relative to visualFrom)
    const audioLocalStart = relStart - visualFrom;
    const audioLocalEnd = relEnd - visualFrom;

    console.log(
      `  ${seg.segmentId.padEnd(26)} from=${String(visualFrom).padStart(4)}, duration=${String(visualDuration).padStart(4)}  ` +
      `(audio plays at local frame ${audioLocalStart}-${audioLocalEnd})`
    );
  }
}
