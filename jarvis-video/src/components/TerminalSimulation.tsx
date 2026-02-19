import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { typewriterText, fadeIn, scaleSpring } from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";

interface TerminalLine {
  type: "prompt" | "output";
  text: string;
}

interface TerminalSimulationProps {
  title: string;
  lines: TerminalLine[];
  lineDelay?: number;
}

export const TerminalSimulation: React.FC<TerminalSimulationProps> = ({
  title,
  lines,
  lineDelay = 25,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth entrance: slide up + fade in
  const enterProgress = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const enterY = interpolate(frame, [0, 25], [30, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        opacity: enterProgress,
        transform: `translateY(${enterY}px)`,
        width: 1300,
        background: "linear-gradient(180deg, #1e1f2e 0%, #16171f 100%)",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: `0 30px 80px rgba(0,0,0,0.6), 0 0 40px ${theme.colors.primary}15, 0 0 1px ${theme.colors.primary}33`,
        border: `1px solid #2a2b3d`,
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "16px 22px",
          background: "linear-gradient(180deg, #1a1b28 0%, #14151f 100%)",
          gap: 10,
          borderBottom: "1px solid #2a2b3d",
        }}
      >
        {/* Traffic light dots */}
        {["#ff5f56", "#ffbd2e", "#27c93f"].map((color, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: color,
              opacity: fadeIn(frame, i * 3, 8),
              boxShadow: `0 0 6px ${color}44`,
            }}
          />
        ))}
        <div
          style={{
            flex: 1,
            textAlign: "center",
            fontFamily: fontFamilies.mono,
            fontSize: 15,
            color: theme.colors.muted,
            opacity: 0.7,
          }}
        >
          {title}
        </div>
      </div>

      {/* Terminal body */}
      <div style={{ padding: "28px 32px", minHeight: 220 }}>
        {lines.map((line, i) => {
          const lineStart = i * lineDelay;
          const lineOpacity = fadeIn(frame, lineStart, 8);
          const displayText = typewriterText(
            frame,
            fps,
            line.text,
            lineStart + 5,
            line.type === "prompt" ? 2 : 1.5
          );

          // Subtle slide-in per line
          const lineX = interpolate(
            Math.max(0, frame - lineStart),
            [0, 15],
            [-12, 0],
            { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
          );

          const isTyping = displayText.length < line.text.length && displayText.length > 0;

          return (
            <div
              key={i}
              style={{
                opacity: lineOpacity,
                transform: `translateX(${lineX}px)`,
                fontFamily: fontFamilies.mono,
                fontSize: 24,
                lineHeight: 2.2,
                color:
                  line.type === "prompt"
                    ? theme.colors.accent
                    : theme.colors.text,
                display: "flex",
                alignItems: "center",
              }}
            >
              <span>{displayText}</span>
              {isTyping && (
                <span
                  style={{
                    display: "inline-block",
                    width: 11,
                    height: 24,
                    background:
                      line.type === "prompt"
                        ? theme.colors.accent
                        : theme.colors.text,
                    marginLeft: 2,
                    opacity: Math.sin(frame * 0.35) > 0 ? 0.9 : 0,
                    borderRadius: 1,
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Cursor at bottom after all lines done */}
        {(() => {
          const allDone =
            frame >
            lines.length * lineDelay +
              5 +
              Math.max(...lines.map((l) => l.text.length)) * 1.5;
          if (!allDone) return null;
          return (
            <div
              style={{
                marginTop: 8,
                fontFamily: fontFamilies.mono,
                fontSize: 24,
                color: theme.colors.accent,
                lineHeight: 2.2,
              }}
            >
              <span style={{ color: theme.colors.muted }}>$</span>{" "}
              <span
                style={{
                  display: "inline-block",
                  width: 11,
                  height: 24,
                  background: theme.colors.accent,
                  opacity: Math.sin(frame * 0.25) > 0 ? 0.8 : 0,
                  borderRadius: 1,
                }}
              />
            </div>
          );
        })()}
      </div>
    </div>
  );
};
