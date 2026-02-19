import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';

interface LightLeakProps {
  color?: string;
  intensity?: number;
  position?: 'left' | 'right' | 'center' | 'top';
  startFrame: number;
  peakFrame: number;
  endFrame: number;
}

const gradientMap: Record<string, (color: string) => string> = {
  left: (c) =>
    `radial-gradient(ellipse 60% 80% at 10% 50%, ${c}aa, transparent 70%)`,
  right: (c) =>
    `radial-gradient(ellipse 60% 80% at 90% 50%, ${c}aa, transparent 70%)`,
  center: (c) =>
    `radial-gradient(ellipse 80% 60% at 50% 50%, ${c}aa, transparent 70%)`,
  top: (c) =>
    `radial-gradient(ellipse 80% 60% at 50% 10%, ${c}aa, transparent 70%)`,
};

export const LightLeak: React.FC<LightLeakProps> = ({
  color = '#ffffff',
  intensity = 0.15,
  position = 'center',
  startFrame,
  peakFrame,
  endFrame,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [startFrame, peakFrame, endFrame],
    [0, intensity, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  const background = gradientMap[position](color);

  return (
    <AbsoluteFill
      style={{
        opacity,
        background,
        pointerEvents: 'none',
        mixBlendMode: 'screen',
      }}
    />
  );
};
