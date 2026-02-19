import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { VIDEO_CONFIG } from "../utils/theme";

interface SFXEvent {
  file: string;
  frame: number;
  volume: number;
  /** Only set for looping sounds like ambient hum */
  durationInFrames?: number;
}

/**
 * Scene start frames (global), accounting for 15-frame transition overlaps.
 * Mirrors AudioLayer.tsx for reference.
 */
// const SCENE_STARTS = [0, 1043, 1785, 2622, 3548, 4225, 5432, 6143, 6882, 7596];

const SFX_TIMELINE: SFXEvent[] = [
  // ── Ambient hum — continuous low-frequency atmosphere ──
  { file: "ambient-hum.mp3", frame: 0, volume: 0.08, durationInFrames: VIDEO_CONFIG.totalFrames },

  // ── Scene 01 Hook ──
  { file: "typewriter-click.mp3", frame: 15, volume: 0.12 },
  { file: "ui-ping.mp3", frame: 216, volume: 0.15 },
  { file: "ui-ping.mp3", frame: 579, volume: 0.15 },
  { file: "impact-hit.mp3", frame: 792, volume: 0.25 },

  // ── Transition 01→02 ──
  { file: "whoosh-sweep.mp3", frame: 1043, volume: 0.18 },

  // ── Scene 02 Problem ──
  { file: "rising-tone.mp3", frame: 1103, volume: 0.15 },
  { file: "impact-hit.mp3", frame: 1518, volume: 0.20 },

  // ── Transition 02→03 ──
  { file: "whoosh-sweep.mp3", frame: 1785, volume: 0.18 },

  // ── Scene 03 Solution ──
  { file: "impact-hit.mp3", frame: 2158, volume: 0.22 },

  // ── Transition 03→04 ──
  { file: "whoosh-sweep.mp3", frame: 2622, volume: 0.18 },

  // ── Scene 04 Demo ──
  { file: "impact-hit.mp3", frame: 2917, volume: 0.22 },

  // ── Transition 04→05 ──
  { file: "whoosh-sweep.mp3", frame: 3548, volume: 0.18 },

  // ── Scene 05 Ecosystem ──
  { file: "rising-tone.mp3", frame: 3563, volume: 0.15 },
  { file: "impact-hit.mp3", frame: 3613, volume: 0.25 },

  // ── Transition 05→06 ──
  { file: "whoosh-sweep.mp3", frame: 4225, volume: 0.18 },

  // ── Scene 06 Market ──
  { file: "rising-tone.mp3", frame: 4300, volume: 0.18 },
  { file: "impact-hit.mp3", frame: 4435, volume: 0.28 },

  // ── Transition 06→07 ──
  { file: "whoosh-sweep.mp3", frame: 5432, volume: 0.18 },

  // ── Scene 07 Roadmap ──
  { file: "success-chime.mp3", frame: 5502, volume: 0.20 },

  // ── Transition 07→08 ──
  { file: "whoosh-sweep.mp3", frame: 6143, volume: 0.18 },

  // ── Scene 08 Business ──
  { file: "ui-ping.mp3", frame: 6602, volume: 0.15 },

  // ── Transition 08→09 ──
  { file: "whoosh-sweep.mp3", frame: 6882, volume: 0.18 },

  // ── Scene 09 Competition ──
  { file: "success-chime.mp3", frame: 7057, volume: 0.20 },

  // ── Transition 09→10 ──
  { file: "whoosh-sweep.mp3", frame: 7596, volume: 0.18 },

  // ── Scene 10 Vision ──
  { file: "typewriter-click.mp3", frame: 7916, volume: 0.12 },
  { file: "impact-hit.mp3", frame: 8335, volume: 0.30 },
];

/**
 * SFXLayer — schedules sound effects at specific global frames.
 * Mounted alongside AudioLayer in Root.tsx.
 * All volumes kept ≤0.30 to avoid interfering with TTS voiceover.
 */
export const SFXLayer: React.FC = () => {
  return (
    <>
      {SFX_TIMELINE.map((sfx, i) => {
        if (sfx.durationInFrames) {
          // Looping sound (ambient hum)
          return (
            <Sequence
              key={`sfx-${i}`}
              from={sfx.frame}
              durationInFrames={sfx.durationInFrames}
            >
              <Audio
                src={staticFile(`audio/sfx/${sfx.file}`)}
                volume={sfx.volume}
                loop
              />
            </Sequence>
          );
        }

        // One-shot sound effect
        return (
          <Sequence key={`sfx-${i}`} from={sfx.frame}>
            <Audio
              src={staticFile(`audio/sfx/${sfx.file}`)}
              volume={sfx.volume}
            />
          </Sequence>
        );
      })}
    </>
  );
};
