import React from "react";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Problem } from "./scenes/Scene02Problem";
import { Scene03Solution } from "./scenes/Scene03Solution";
import { Scene04HowItWorks } from "./scenes/Scene04HowItWorks";
import { Scene05Ecosystem } from "./scenes/Scene05Ecosystem";
import { Scene06Market } from "./scenes/Scene06Market";
import { Scene07Roadmap } from "./scenes/Scene07Roadmap";
import { Scene08Business } from "./scenes/Scene08Business";
import { Scene09Competition } from "./scenes/Scene09Competition";
import { Scene10Vision } from "./scenes/Scene10Vision";

// Import fonts to trigger loading
import "./utils/fonts";

/*
 * Scene durations calculated from actual TTS audio lengths.
 * Each scene is long enough to fit all voiceover segments at natural speed (1.0x).
 *
 * Total = sum(durations) - 9 * TRANSITION_DURATION
 *       = 8596 - 135 = 8461 frames (282s @ 30fps)
 */

const TRANSITION_DURATION = 15;

const adjustedScenes = [
  { component: Scene01Hook, duration: 1058 },
  { component: Scene02Problem, duration: 757 },
  { component: Scene03Solution, duration: 852 },
  { component: Scene04HowItWorks, duration: 941 },
  { component: Scene05Ecosystem, duration: 692 },
  { component: Scene06Market, duration: 1222 },
  { component: Scene07Roadmap, duration: 726 },
  { component: Scene08Business, duration: 754 },
  { component: Scene09Competition, duration: 729 },
  { component: Scene10Vision, duration: 865 },
];
// Sum: 1058+757+852+941+692+1222+726+754+729+865 = 8596
// Effective: 8596 - 9*15 = 8596 - 135 = 8461 ✓

export const Video: React.FC = () => {
  return (
    <TransitionSeries>
      {adjustedScenes.map((scene, i) => {
        const SceneComponent = scene.component;
        return (
          <React.Fragment key={i}>
            <TransitionSeries.Sequence durationInFrames={scene.duration}>
              <SceneComponent />
            </TransitionSeries.Sequence>

            {i < adjustedScenes.length - 1 && (
              <TransitionSeries.Transition
                presentation={fade()}
                timing={linearTiming({
                  durationInFrames: TRANSITION_DURATION,
                })}
              />
            )}
          </React.Fragment>
        );
      })}
    </TransitionSeries>
  );
};
