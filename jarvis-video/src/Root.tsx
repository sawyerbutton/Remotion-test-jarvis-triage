import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { Video } from "./Video";
import { AudioLayer } from "./components/AudioLayer";
import { SFXLayer } from "./components/SFXLayer";
import { VIDEO_CONFIG } from "./utils/theme";
import "./style.css";

/**
 * Wrapper component that layers the visual Video content
 * with the AudioLayer (BGM + TTS voiceover).
 */
const JarvisVideoComposition: React.FC = () => {
  return (
    <AbsoluteFill>
      <Video />
      <AudioLayer />
      <SFXLayer />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="JarvisVideo"
      component={JarvisVideoComposition}
      durationInFrames={VIDEO_CONFIG.totalFrames}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
