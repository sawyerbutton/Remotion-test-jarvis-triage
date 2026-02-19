import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { fadeSlideUp, fadeIn } from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Accent line grows under label
  const lineWidth = interpolate(Math.max(0, frame - 5), [0, 20], [0, 60], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 120px",
      }}
    >
      {/* Label */}
      <div
        style={{
          opacity: fadeIn(frame, 0, 15),
          fontFamily: fontFamilies.mono,
          fontSize: 17,
          fontWeight: 600,
          color: theme.colors.accent,
          letterSpacing: "0.25em",
          textTransform: "uppercase" as const,
          marginBottom: 12,
        }}
      >
        {label}
      </div>

      {/* Accent line */}
      <div
        style={{
          width: lineWidth,
          height: 2,
          background: theme.gradients.accent,
          borderRadius: 1,
          marginBottom: 20,
        }}
      />

      {/* Title */}
      <div
        style={{
          ...fadeSlideUp(frame, fps, 10, 35),
          fontFamily: fontFamilies.title,
          fontSize: 80,
          fontWeight: 700,
          color: theme.colors.text,
          lineHeight: 1.15,
          marginBottom: 16,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </div>

      {/* Subtitle */}
      {subtitle && (
        <div
          style={{
            ...fadeSlideUp(frame, fps, 22, 25),
            fontFamily: fontFamilies.body,
            fontSize: 30,
            color: theme.colors.muted,
            lineHeight: 1.4,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
