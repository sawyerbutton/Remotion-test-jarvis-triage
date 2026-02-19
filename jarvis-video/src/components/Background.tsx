import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { theme } from "../utils/theme";

/**
 * Animated dark-tech background with subtle grid and floating particles.
 * All animation driven by useCurrentFrame() — no CSS transitions.
 */
export const Background: React.FC<{
  variant?: "default" | "warm" | "accent" | "cold" | "climax";
}> = ({ variant = "default" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gradientColors = {
    default: [theme.colors.background, "#0f0f1a", "#1a1a2e"],
    warm: [theme.colors.background, "#1a0f0f", "#2e1a1a"],
    accent: [theme.colors.background, "#0f1a1a", "#1a2e2e"],
    cold: [theme.colors.background, "#0a0f1a", "#0f1a2e"],
    climax: [theme.colors.background, "#1a0a1f", "#2e1a3e"],
  };

  const colors = gradientColors[variant];

  // Subtle gradient shift over time
  const gradientAngle = interpolate(frame, [0, 900], [180, 200], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Base gradient */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(${gradientAngle}deg, ${colors[0]} 0%, ${colors[1]} 50%, ${colors[2]} 100%)`,
        }}
      />

      {/* Dot grid pattern */}
      <AbsoluteFill style={{ opacity: 0.03 }}>
        <svg width={1920} height={1080}>
          <defs>
            <pattern
              id="grid"
              width={60}
              height={60}
              patternUnits="userSpaceOnUse"
            >
              <circle cx={30} cy={30} r={1} fill="#ffffff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </AbsoluteFill>

      {/* Subtle radial glow at center */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 800px 500px at 50% 50%, ${theme.colors.primary}08, transparent)`,
        }}
      />

      {/* Top-left accent glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          left: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.primary}06, transparent 70%)`,
          opacity: interpolate(
            Math.sin(frame / fps * 0.5),
            [-1, 1],
            [0.3, 0.7],
          ),
        }}
      />

      {/* Bottom-right accent glow */}
      <div
        style={{
          position: "absolute",
          bottom: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.secondary}06, transparent 70%)`,
          opacity: interpolate(
            Math.cos(frame / fps * 0.4),
            [-1, 1],
            [0.3, 0.7],
          ),
        }}
      />

      {/* Horizontal subtle line at ~33% and ~66% */}
      <div
        style={{
          position: "absolute",
          top: "33%",
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${theme.colors.primary}08, transparent)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "66%",
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${theme.colors.secondary}08, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Vignette overlay — darkens edges for cinematic feel.
 */
export const Vignette: React.FC<{
  intensity?: number;
  dynamicIntensity?: (frame: number) => number;
}> = ({ intensity = 0.4, dynamicIntensity }) => {
  const frame = useCurrentFrame();
  const effectiveIntensity = dynamicIntensity ? dynamicIntensity(frame) : intensity;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 80% 80% at 50% 50%, transparent 50%, rgba(0,0,0,${effectiveIntensity}) 100%)`,
        pointerEvents: "none",
      }}
    />
  );
};
