import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  spring,
} from "remotion";
import { Background, Vignette } from "../components/Background";
import {
  fadeSlideUp,
  fadeIn,
  fadeOut,
  scaleSpring,
  glowPulse,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";
import { Icon } from "../components/Icon";
import { ParticleField } from "../components/ParticleField";
import { LightLeak } from "../components/LightLeak";

export const Scene10Vision: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="climax" />
      <ParticleField density={80} speed={1.0} color={theme.colors.primary} maxSize={3.5} connectLines />
      <Vignette dynamicIntensity={(frame) => {
        // Tight during quote (320-559), release during endcard (739+)
        if (frame >= 739) {
          return interpolate(frame, [739, 790], [0.4, 0.20], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
        }
        if (frame >= 320) {
          return interpolate(frame, [320, 400], [0.4, 0.55], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
        }
        return 0.4;
      }} />

      <Sequence from={15} durationInFrames={315} premountFor={10}>
        <SegmentFade endFade={295}><Convergence /></SegmentFade>
      </Sequence>

      <Sequence from={320} durationInFrames={240} premountFor={10}>
        <SegmentFade endFade={220}><QuoteCard /></SegmentFade>
      </Sequence>

      <Sequence from={550} durationInFrames={199} premountFor={10}>
        <SegmentFade endFade={179}><CallToAction /></SegmentFade>
      </Sequence>

      <Sequence from={739} durationInFrames={126} premountFor={10}>
        <EndCard />
      </Sequence>

      <LightLeak color={theme.colors.primary} intensity={0.2} position="center" startFrame={320} peakFrame={450} endFrame={560} />
    </AbsoluteFill>
  );
};

const SegmentFade: React.FC<{ children: React.ReactNode; endFade: number }> = ({ children, endFade }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, 18) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const Convergence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const forces = [
    { label: "AI Agent", icon: "robot", desc: "足够聪明", angle: -90, color: "#6366f1" },
    { label: "语音AI", icon: "mic", desc: "足够自然", angle: 150, color: "#06b6d4" },
    { label: "AR设备", icon: "glasses", desc: "足够轻便", angle: 30, color: "#8b5cf6" },
  ];

  const cx = 960;
  const cy = 520;
  const radius = 300;
  const cardW = 210;
  const cardH = 140;

  // Converge from radius to 60% (keeps good separation from center)
  const forcePositions = forces.map((f, i) => {
    const delay = i * 18;
    const conv = interpolate(frame, [delay, delay + 100], [1, 0.58], {
      extrapolateRight: "clamp", extrapolateLeft: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const rad = (f.angle * Math.PI) / 180;
    const posX = cx + Math.cos(rad) * radius * conv;
    const posY = cy + Math.sin(rad) * radius * conv;
    return { ...f, delay, posX, posY };
  });

  return (
    <AbsoluteFill>
      {/* Title */}
      <div style={{
        ...fadeSlideUp(frame, fps, 0),
        position: "absolute", top: 60, left: 0, right: 0,
        textAlign: "center",
        fontFamily: fontFamilies.title, fontSize: 48, fontWeight: 700,
        color: theme.colors.text, letterSpacing: "-0.01em",
      }}>
        历史性的交汇点
      </div>

      {/* Connecting lines from each force to center */}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {forcePositions.map((f, i) => {
          const lineLen = Math.sqrt((f.posX - cx) ** 2 + (f.posY - cy) ** 2);
          const drawProgress = interpolate(frame, [f.delay + 40, f.delay + 90], [0, 1], {
            extrapolateRight: "clamp", extrapolateLeft: "clamp",
          });
          return (
            <line
              key={i}
              x1={f.posX} y1={f.posY}
              x2={cx} y2={cy}
              stroke={f.color}
              strokeWidth={2}
              strokeDasharray={lineLen}
              strokeDashoffset={lineLen * (1 - drawProgress)}
              opacity={0.4}
            />
          );
        })}
      </svg>

      {/* Force cards */}
      {forcePositions.map((f, i) => (
        <div key={i} style={{
          position: "absolute",
          left: f.posX - cardW / 2,
          top: f.posY - cardH / 2,
          width: cardW,
          opacity: fadeIn(frame, f.delay, 18),
          display: "flex", flexDirection: "column", alignItems: "center",
          gap: 8,
        }}>
          <Icon name={f.icon} size={60} color={f.color} />
          <div style={{
            fontFamily: fontFamilies.title, fontSize: 26, fontWeight: 700,
            color: theme.colors.text,
          }}>{f.label}</div>
          <div style={{
            fontFamily: fontFamilies.body, fontSize: 18, color: theme.colors.muted,
          }}>{f.desc}</div>
        </div>
      ))}

      {/* Center: Jarvis Mode */}
      <div style={{
        position: "absolute",
        left: cx - 120, top: cy - 45,
        width: 240,
        opacity: fadeIn(frame, 80, 30),
        textAlign: "center",
      }}>
        {/* Glowing ring */}
        <div style={{
          width: 90, height: 90, borderRadius: "50%",
          border: `2px solid ${theme.colors.primary}88`,
          background: `${theme.colors.primary}12`,
          boxShadow: `0 0 ${20 + glow * 30}px ${theme.colors.primary}33`,
          margin: "0 auto 12px",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon name="zap" size={40} color={theme.colors.primary} />
        </div>
        <div style={{
          fontFamily: fontFamilies.title, fontSize: 28, fontWeight: 700,
          background: theme.gradients.primary,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${15 + glow * 20}px ${theme.colors.primary}55)`,
        }}>
          Jarvis Mode
        </div>
        <div style={{
          fontFamily: fontFamilies.body, fontSize: 16, color: theme.colors.muted, marginTop: 4,
        }}>
          缺少的连接器
        </div>
      </div>
    </AbsoluteFill>
  );
};

const QuoteCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const quote = "不是盯着屏幕等AI，而是AI跟着你走，在你需要的时刻，用最少的信息，帮你做最关键的决策。";
  const charDelay = 3;
  const charsToShow = Math.floor(frame / charDelay);
  const displayText = quote.slice(0, Math.min(charsToShow, quote.length));
  const isComplete = charsToShow >= quote.length;

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "0 220px",
      }}
    >
      {/* Decorative quote mark */}
      <div style={{
        opacity: fadeIn(frame, 0, 20) * 0.15,
        fontFamily: "Georgia, serif", fontSize: 200, color: theme.colors.primary,
        position: "absolute", top: "28%", left: "18%", lineHeight: 1,
      }}>
        "
      </div>

      <div style={{
        fontFamily: fontFamilies.title, fontSize: 48, fontWeight: 700,
        color: theme.colors.text, lineHeight: 1.6, textAlign: "center",
        textShadow: isComplete ? `0 0 ${glow * 25}px ${theme.colors.primary}33` : "none",
        letterSpacing: "-0.01em",
      }}>
        "{displayText}"
      </div>

      {/* Cursor while typing */}
      {!isComplete && (
        <div style={{
          position: "absolute", bottom: "42%", right: "22%",
          width: 3, height: 48, background: theme.colors.primary, borderRadius: 2,
          opacity: Math.sin(frame * 0.3) > 0 ? 0.7 : 0,
        }} />
      )}
    </AbsoluteFill>
  );
};

const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const badges = ["MIT License", "OpenClaw Skill", "中英双语"];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 22,
      }}
    >
      <div style={{
        ...scaleSpring(frame, fps, 0, { damping: 12, stiffness: 100 }),
        fontFamily: fontFamilies.title, fontSize: 96, fontWeight: 700,
        background: theme.gradients.primary,
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        filter: `drop-shadow(0 0 ${20 + glow * 25}px ${theme.colors.primary}44)`,
        letterSpacing: "-0.02em",
      }}>
        Jarvis Mode
      </div>

      <div style={{
        ...fadeSlideUp(frame, fps, 12),
        fontFamily: fontFamilies.body, fontSize: 30, color: theme.colors.muted,
      }}>
        开源 · 语音优先 · AR原生
      </div>

      <div style={{
        ...fadeSlideUp(frame, fps, 22),
        fontFamily: fontFamilies.mono, fontSize: 24, color: theme.colors.accent, marginTop: 8,
      }}>
        github.com/jarvis-mode
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
        {badges.map((badge, i) => (
          <div key={i} style={{
            ...fadeSlideUp(frame, fps, 32 + i * 10),
            background: `${theme.colors.surface}cc`,
            borderRadius: 100, padding: "10px 28px",
            fontFamily: fontFamilies.body, fontSize: 17, color: theme.colors.text,
            border: `1px solid ${theme.colors.surfaceLight}`,
          }}>{badge}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const entryScale = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 150, mass: 1.2 },
  });

  // Fade in, hold, then fade to black
  const opacity = interpolate(frame, [0, 20, 96, 124], [0, 1, 1, 0], {
    extrapolateRight: "clamp", extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 16,
        opacity,
      }}
    >
      <div style={{
        fontFamily: fontFamilies.title, fontSize: 52, fontWeight: 700,
        color: theme.colors.text,
        textShadow: `0 0 ${glow * 50}px ${theme.colors.primary}55`,
        letterSpacing: "0.02em",
        transform: `scale(${entryScale})`,
      }}>
        Walk and Code, Walk and Decide
      </div>
      <div style={{
        fontFamily: fontFamilies.body, fontSize: 26, color: theme.colors.muted,
      }}>
        无需屏幕的AI交互时代
      </div>
    </AbsoluteFill>
  );
};
