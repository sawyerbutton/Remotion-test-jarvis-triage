import React from "react";
import { Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { VIDEO_CONFIG } from "../utils/theme";
import audioDurations from "../data/audio-durations.json";

/**
 * Scene start frames (global), accounting for 15-frame transition overlaps.
 */
const SCENE_START_FRAMES = [
  0, 1043, 1785, 2622, 3548, 4225, 5432, 6143, 6882, 7596,
] as const;

const TRANSITION_FRAMES = 15;

/** Scene energy coefficients for BGM volume modulation */
function getSceneEnergy(frame: number): number {
  const energyMap: [number, number][] = [
    [0, 0.85],        // Scene 01: mystery
    [1043, 0.70],     // Scene 02: tension, low
    [1785, 0.90],     // Scene 03: building
    [2622, 0.85],     // Scene 04: stable
    [3548, 0.95],     // Scene 05: growth
    [4225, 1.00],     // Scene 06: climax
    [5432, 0.85],     // Scene 07: calm
    [6143, 0.80],     // Scene 08: professional
    [6882, 0.75],     // Scene 09: tension, low
    [7596, 1.10],     // Scene 10: highest energy
  ];

  // Find which scene we're in
  for (let i = energyMap.length - 1; i >= 0; i--) {
    if (frame >= energyMap[i][0]) {
      return energyMap[i][1];
    }
  }
  return 0.85;
}

/**
 * Segment definition with designed visual start frame.
 */
interface SegmentDef {
  segmentId: string;
  sceneIndex: number;
  localStart: number;
}

const SEGMENTS: SegmentDef[] = [
  // Scene 01
  { segmentId: "hook-persona", sceneIndex: 0, localStart: 90 },
  { segmentId: "hook-terminal", sceneIndex: 0, localStart: 210 },
  { segmentId: "hook-hud", sceneIndex: 0, localStart: 390 },
  { segmentId: "hook-punchline", sceneIndex: 0, localStart: 480 },
  // Scene 02
  { segmentId: "problem-title", sceneIndex: 1, localStart: 0 },
  { segmentId: "problem-stats", sceneIndex: 1, localStart: 60 },
  { segmentId: "problem-comparison", sceneIndex: 1, localStart: 240 },
  { segmentId: "problem-hardware", sceneIndex: 1, localStart: 420 },
  // Scene 03
  { segmentId: "solution-title", sceneIndex: 2, localStart: 0 },
  { segmentId: "solution-flow", sceneIndex: 2, localStart: 90 },
  { segmentId: "solution-triage-levels", sceneIndex: 2, localStart: 270 },
  // Scene 04
  { segmentId: "demo-title", sceneIndex: 3, localStart: 0 },
  { segmentId: "demo-steps", sceneIndex: 3, localStart: 60 },
  { segmentId: "demo-tech-highlight", sceneIndex: 3, localStart: 420 },
  // Scene 05
  { segmentId: "ecosystem-openclaw", sceneIndex: 4, localStart: 0 },
  { segmentId: "ecosystem-architecture", sceneIndex: 4, localStart: 120 },
  { segmentId: "ecosystem-advantages", sceneIndex: 4, localStart: 360 },
  // Scene 06
  { segmentId: "market-title", sceneIndex: 5, localStart: 0 },
  { segmentId: "market-venn", sceneIndex: 5, localStart: 60 },
  { segmentId: "market-timing", sceneIndex: 5, localStart: 300 },
  { segmentId: "market-users", sceneIndex: 5, localStart: 450 },
  // Scene 07
  { segmentId: "roadmap-title", sceneIndex: 6, localStart: 0 },
  { segmentId: "roadmap-timeline", sceneIndex: 6, localStart: 60 },
  { segmentId: "roadmap-milestones", sceneIndex: 6, localStart: 360 },
  // Scene 08
  { segmentId: "biz-title", sceneIndex: 7, localStart: 0 },
  { segmentId: "biz-phases", sceneIndex: 7, localStart: 60 },
  { segmentId: "biz-pricing", sceneIndex: 7, localStart: 240 },
  // Scene 09
  { segmentId: "comp-title", sceneIndex: 8, localStart: 0 },
  { segmentId: "comp-matrix", sceneIndex: 8, localStart: 60 },
  { segmentId: "comp-moats", sceneIndex: 8, localStart: 270 },
  // Scene 10
  { segmentId: "vision-convergence", sceneIndex: 9, localStart: 0 },
  { segmentId: "vision-quote", sceneIndex: 9, localStart: 180 },
  { segmentId: "vision-cta", sceneIndex: 9, localStart: 360 },
  { segmentId: "vision-end", sceneIndex: 9, localStart: 480 },
];

/**
 * Build the sequential audio timeline.
 *
 * Rule: each segment starts at the LATER of:
 *   (a) its designed visual start frame
 *   (b) the previous segment's actual end frame (to prevent overlap)
 *
 * For the first segment of a scene (sceneIndex differs from previous),
 * we also ensure it doesn't start during the transition period —
 * at least TRANSITION_FRAMES after the scene start.
 */
function buildTimeline(): Array<{
  segmentId: string;
  startFrame: number;
  audioFrames: number;
}> {
  // Build a lookup from audio-durations.json
  const durationMap = new Map<string, number>();
  for (const entry of audioDurations as Array<{
    segmentId: string;
    durationFrames: number;
  }>) {
    durationMap.set(entry.segmentId, entry.durationFrames);
  }

  const timeline: Array<{
    segmentId: string;
    startFrame: number;
    audioFrames: number;
  }> = [];

  let prevEndFrame = 0;

  for (let i = 0; i < SEGMENTS.length; i++) {
    const seg = SEGMENTS[i];
    const designedStart =
      SCENE_START_FRAMES[seg.sceneIndex] + seg.localStart;

    // If this is the first segment of a new scene (not scene 0),
    // ensure we don't overlap with previous scene's transition
    const isNewScene =
      i === 0 || SEGMENTS[i - 1].sceneIndex !== seg.sceneIndex;
    const sceneMinStart = isNewScene && seg.sceneIndex > 0
      ? SCENE_START_FRAMES[seg.sceneIndex] + TRANSITION_FRAMES
      : 0;

    // Start at the later of: designed frame, previous end, scene min
    const startFrame = Math.max(designedStart, prevEndFrame, sceneMinStart);

    // Audio duration in frames (fall back to a generous estimate if not measured)
    const audioFrames = durationMap.get(seg.segmentId) ?? 150;

    timeline.push({ segmentId: seg.segmentId, startFrame, audioFrames });

    // Update the running end position
    prevEndFrame = startFrame + audioFrames;
  }

  return timeline;
}

const AUDIO_TIMELINE = buildTimeline();

/* ── BGM Volume Ducking ─────────────────────────────────── */

const BGM_NORMAL_VOLUME = 0.18;
const BGM_DUCK_VOLUME = 0.06;
const BGM_RAMP_FRAMES = 8;

function getTTSActivity(frame: number): number {
  for (const seg of AUDIO_TIMELINE) {
    const end = seg.startFrame + seg.audioFrames;
    if (frame >= seg.startFrame && frame <= end) {
      const framesIn = frame - seg.startFrame;
      if (framesIn < BGM_RAMP_FRAMES) return framesIn / BGM_RAMP_FRAMES;
      const framesLeft = end - frame;
      if (framesLeft < BGM_RAMP_FRAMES) return framesLeft / BGM_RAMP_FRAMES;
      return 1;
    }
  }
  return 0;
}

const BGMTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const ttsActivity = getTTSActivity(frame);
  const energy = getSceneEnergy(frame);
  const volume =
    (BGM_NORMAL_VOLUME - ttsActivity * (BGM_NORMAL_VOLUME - BGM_DUCK_VOLUME)) * energy;

  return (
    <Audio
      src={staticFile("audio/bgm/bgm-instrumental-2026-02-17T16-09-43.mp3")}
      loop
      volume={volume}
    />
  );
};

/* ── Main AudioLayer ────────────────────────────────────── */

export const AudioLayer: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={VIDEO_CONFIG.totalFrames}>
        <BGMTrack />
      </Sequence>

      {AUDIO_TIMELINE.map((seg) => (
        <Sequence key={seg.segmentId} from={seg.startFrame}>
          <Audio
            src={staticFile(`audio/tts/${seg.segmentId}.mp3`)}
            volume={1}
          />
        </Sequence>
      ))}
    </>
  );
};
