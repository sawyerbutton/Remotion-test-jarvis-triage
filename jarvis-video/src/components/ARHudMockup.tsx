import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import {
  fadeIn,
  fadeSlideUp,
  typewriterText,
  glowPulse,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";

interface ARHudMockupProps {
  hudLines: string[];
  voiceResponse?: string;
  result?: string;
  glowColor?: string;
}

export const ARHudMockup: React.FC<ARHudMockupProps> = ({
  hudLines,
  voiceResponse,
  result,
  glowColor = theme.colors.primary,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  // HUD panel entrance
  const panelScale = interpolate(frame, [0, 20], [0.92, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const panelOpacity = fadeIn(frame, 0, 15);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
      }}
    >
      {/* HUD Panel */}
      <div
        style={{
          opacity: panelOpacity,
          transform: `scale(${panelScale})`,
          width: 960,
          background: `linear-gradient(180deg, ${theme.colors.background}dd, ${theme.colors.background}ee)`,
          backdropFilter: "blur(20px)",
          borderRadius: 20,
          border: `1.5px solid ${glowColor}88`,
          boxShadow: `
            0 0 ${20 + glow * 25}px ${glowColor}33,
            inset 0 0 ${10 + glow * 10}px ${glowColor}08,
            0 20px 60px rgba(0,0,0,0.4)
          `,
          padding: "36px 44px",
          position: "relative" as const,
          overflow: "hidden",
        }}
      >
        {/* Corner brackets for AR feel */}
        {[
          { top: 0, left: 0 },
          { top: 0, right: 0 },
          { bottom: 0, left: 0 },
          { bottom: 0, right: 0 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              ...pos,
              width: 24,
              height: 24,
              borderColor: `${glowColor}66`,
              borderStyle: "solid",
              borderWidth: 0,
              ...(pos.top === 0 && pos.left === 0
                ? { borderTopWidth: 2, borderLeftWidth: 2, borderTopLeftRadius: 6 }
                : {}),
              ...(pos.top === 0 && pos.right === 0
                ? { borderTopWidth: 2, borderRightWidth: 2, borderTopRightRadius: 6 }
                : {}),
              ...(pos.bottom === 0 && pos.left === 0
                ? { borderBottomWidth: 2, borderLeftWidth: 2, borderBottomLeftRadius: 6 }
                : {}),
              ...(pos.bottom === 0 && pos.right === 0
                ? { borderBottomWidth: 2, borderRightWidth: 2, borderBottomRightRadius: 6 }
                : {}),
              opacity: fadeIn(frame, 5 + i * 3, 10),
            }}
          />
        ))}

        {/* Scan line sweeping down */}
        <div
          style={{
            position: "absolute",
            top: interpolate(frame % 90, [0, 90], [0, 100], {
              extrapolateRight: "clamp",
            }).toString() + "%",
            left: 0,
            right: 0,
            height: 2,
            background: `linear-gradient(90deg, transparent 5%, ${glowColor}44 30%, ${glowColor}88 50%, ${glowColor}44 70%, transparent 95%)`,
            opacity: 0.6,
          }}
        />

        {/* Status indicator top-right */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 16,
            display: "flex",
            alignItems: "center",
            gap: 6,
            opacity: fadeIn(frame, 10, 10),
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: theme.colors.success,
              boxShadow: `0 0 6px ${theme.colors.success}`,
              opacity: 0.5 + glow * 0.5,
            }}
          />
          <span
            style={{
              fontFamily: fontFamilies.mono,
              fontSize: 12,
              color: theme.colors.muted,
            }}
          >
            JARVIS HUD
          </span>
        </div>

        {/* HUD lines */}
        {hudLines.map((line, i) => {
          const lineDelay = i * 15;
          const text = typewriterText(frame, fps, line, lineDelay + 12, 1.8);
          const isSubOption = line.startsWith("  ");

          return (
            <div
              key={i}
              style={{
                opacity: fadeIn(frame, lineDelay, 10),
                fontFamily: fontFamilies.mono,
                fontSize: isSubOption ? 22 : 26,
                color: isSubOption ? theme.colors.muted : theme.colors.text,
                lineHeight: 2.2,
                paddingLeft: isSubOption ? 28 : 0,
                letterSpacing: isSubOption ? "0.02em" : 0,
              }}
            >
              {text}
            </div>
          );
        })}
      </div>

      {/* Voice response */}
      {voiceResponse && (
        <div
          style={{
            ...fadeSlideUp(frame, fps, 55, 20),
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: `${theme.colors.surface}88`,
            borderRadius: 100,
            padding: "12px 32px",
            border: `1px solid ${theme.colors.surfaceLight}`,
          }}
        >
          <div
            style={{
              opacity: 0.5 + glow * 0.5,
              display: "flex",
              alignItems: "center",
            }}
          >
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={theme.colors.accent} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="2" width="6" height="11" rx="3" />
              <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
              <path d="M12 18v4M8 22h8" />
            </svg>
          </div>
          <div
            style={{
              fontFamily: fontFamilies.title,
              fontSize: 32,
              color: theme.colors.accent,
              fontWeight: 600,
            }}
          >
            {typewriterText(frame, fps, voiceResponse, 65, 4)}
          </div>
        </div>
      )}

      {/* Result confirmation */}
      {result && (
        <div
          style={{
            ...fadeSlideUp(frame, fps, 85, 20),
            fontFamily: fontFamilies.body,
            fontSize: 26,
            color: theme.colors.success,
            textAlign: "center",
            fontWeight: 600,
          }}
        >
          {typewriterText(frame, fps, result, 95, 1.5)}
        </div>
      )}
    </div>
  );
};
