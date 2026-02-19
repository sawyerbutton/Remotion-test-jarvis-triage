import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { scaleSpring, countUpValue, staggerDelay, fadeIn } from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  source?: string;
  index?: number;
  stagger?: number;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  value,
  label,
  source,
  index = 0,
  stagger = 30,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = staggerDelay(index, stagger);

  // Smooth entrance
  const enterY = interpolate(
    Math.max(0, frame - delay),
    [0, 25],
    [40, 0],
    { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const enterOpacity = fadeIn(frame, delay, 20);

  const displayValue = countUpValue(frame, fps, value, delay + 10, 50);

  return (
    <div
      style={{
        opacity: enterOpacity,
        transform: `translateY(${enterY}px)`,
        background: `linear-gradient(160deg, ${theme.colors.surface} 0%, ${theme.colors.surfaceLight}88 100%)`,
        borderRadius: 24,
        padding: "44px 36px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        border: `1px solid ${theme.colors.surfaceLight}`,
        boxShadow: `0 10px 40px rgba(0,0,0,0.25)`,
        minWidth: 300,
        flex: 1,
      }}
    >
      <div>{icon}</div>
      <div
        style={{
          fontFamily: fontFamilies.title,
          fontSize: 52,
          fontWeight: 700,
          color: theme.colors.text,
          background: theme.gradients.primary,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          lineHeight: 1.2,
        }}
      >
        {displayValue}
      </div>
      <div
        style={{
          fontFamily: fontFamilies.body,
          fontSize: 22,
          color: theme.colors.muted,
          textAlign: "center",
          lineHeight: 1.4,
        }}
      >
        {label}
      </div>
      {source && (
        <div
          style={{
            fontFamily: fontFamilies.mono,
            fontSize: 14,
            color: theme.colors.muted,
            opacity: 0.5,
            marginTop: 4,
          }}
        >
          {source}
        </div>
      )}
    </div>
  );
};
