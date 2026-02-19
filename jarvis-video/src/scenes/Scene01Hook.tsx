import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";
import { Background, Vignette } from "../components/Background";
import { ParticleField } from "../components/ParticleField";
import { LightLeak } from "../components/LightLeak";
import { TerminalSimulation } from "../components/TerminalSimulation";
import { ARHudMockup } from "../components/ARHudMockup";
import {
  typewriterText,
  fadeSlideUp,
  scaleSpring,
  fadeIn,
  fadeOut,
  glowPulse,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";
import { Icon } from "../components/Icon";

export const Scene01Hook: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <ParticleField density={70} speed={0.8} color={theme.colors.primary} maxSize={3} />
      <Vignette intensity={0.35} />

      {/* Segment 1: "早上 8:15" — typewriter with cinematic silence */}
      <Sequence from={0} durationInFrames={80} premountFor={10}>
        <HookTime />
      </Sequence>

      {/* Segment 2: persona intro */}
      <Sequence from={80} durationInFrames={146} premountFor={10}>
        <HookPersona />
      </Sequence>

      {/* Segment 3: terminal simulation */}
      <Sequence from={216} durationInFrames={373} premountFor={10}>
        <HookTerminal />
      </Sequence>

      {/* Segment 4: AR HUD */}
      <Sequence from={579} durationInFrames={223} premountFor={10}>
        <HookHud />
      </Sequence>

      {/* Segment 5: punchline */}
      <Sequence from={792} durationInFrames={266} premountFor={10}>
        <HookPunchline />
      </Sequence>

      <LightLeak color={theme.colors.primary} intensity={0.15} position="center" startFrame={792} peakFrame={830} endFrame={1000} />
    </AbsoluteFill>
  );
};

/* ── Segment: 早上 8:15 ────────────────────────────────── */
const HookTime: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const text = typewriterText(frame, fps, "早上 8:15", 15, 6);

  // Subtle zoom in effect on the background
  const zoom = interpolate(frame, [0, 79], [1, 1.02], {
    extrapolateRight: "clamp",
  });

  // Fade out at end of segment
  const opacity = frame > 60 ? fadeOut(frame, 60, 18) : 1;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${zoom})`,
        opacity,
      }}
    >
      {/* Subtle time-label above */}
      <div
        style={{
          position: "absolute",
          top: "38%",
          opacity: fadeIn(frame, 5, 20) * 0.4,
          fontFamily: fontFamilies.mono,
          fontSize: 16,
          color: theme.colors.muted,
          letterSpacing: "0.3em",
        }}
      >
        SCENE START
      </div>

      <div
        style={{
          fontFamily: fontFamilies.title,
          fontSize: 140,
          fontWeight: 700,
          color: theme.colors.text,
          letterSpacing: "-0.02em",
          textShadow: `0 0 60px ${theme.colors.primary}22`,
        }}
      >
        {text}
        <span
          style={{
            display: "inline-block",
            width: 4,
            height: 110,
            background: theme.colors.text,
            marginLeft: 10,
            opacity: Math.sin(frame * 0.3) > 0 ? 0.8 : 0,
            verticalAlign: "middle",
            borderRadius: 2,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ── Segment: 小林戴着 AR 眼镜出门 ──────────────────────── */
const HookPersona: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fade out at end
  const opacity = frame > 126 ? fadeOut(frame, 126, 18) : 1;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        opacity,
      }}
    >
      {/* Icon with spring bounce */}
      <div style={{ ...scaleSpring(frame, fps, 5, { damping: 12 }) }}>
        <Icon name="glasses" size={72} color="#06b6d4" />
      </div>

      {/* Headline */}
      <div
        style={{
          ...fadeSlideUp(frame, fps, 12, 30),
          fontFamily: fontFamilies.title,
          fontSize: 56,
          fontWeight: 700,
          color: theme.colors.text,
          textAlign: "center",
          letterSpacing: "-0.01em",
        }}
      >
        小林戴着 AR 眼镜出门
      </div>

      {/* Subtext */}
      <div
        style={{
          ...fadeSlideUp(frame, fps, 22, 20),
          fontFamily: fontFamilies.body,
          fontSize: 28,
          color: theme.colors.muted,
        }}
      >
        步行去地铁站
      </div>

      {/* Decorative line below */}
      <div
        style={{
          width: interpolate(Math.max(0, frame - 30), [0, 25], [0, 120], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
          height: 2,
          background: theme.gradients.primary,
          borderRadius: 1,
          marginTop: 8,
        }}
      />
    </AbsoluteFill>
  );
};

/* ── Segment: Terminal ───────────────────────────────────── */
const HookTerminal: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade out at end
  const opacity = frame > 353 ? fadeOut(frame, 353, 18) : 1;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      {/* Ambient label */}
      <div
        style={{
          position: "absolute",
          top: 100,
          opacity: fadeIn(frame, 10, 15) * 0.5,
          fontFamily: fontFamilies.mono,
          fontSize: 15,
          color: theme.colors.muted,
          letterSpacing: "0.15em",
        }}
      >
        Meanwhile, Claude Code is working...
      </div>

      <TerminalSimulation
        title="Claude Code — JWT迁移方案"
        lines={[
          { type: "prompt", text: "$ claude code --plan jwt-migration" },
          { type: "output", text: "✓ 方案已生成：7步实施计划" },
          {
            type: "output",
            text: "▸ 包含：数据库变更 · 中间件重构 · 部署策略",
          },
          { type: "output", text: "? 需要2个决策等待审批..." },
        ]}
        lineDelay={28}
      />
    </AbsoluteFill>
  );
};

/* ── Segment: AR HUD ─────────────────────────────────────── */
const HookHud: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade out at end so punchline comes clean
  const opacity = frame > 203 ? fadeOut(frame, 203, 18) : 1;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      <ARHudMockup
        hudLines={[
          "▸ JWT迁移 (7步)",
          "? 决策 1/2: Token存储",
          "  A: Cookie (安全/CORS复杂)",
          "  B: LocalStorage (简单/XSS风险)",
        ]}
        voiceResponse={'"Cookie."'}
        result="✓ 全程2分钟，甚至没有掏出手机"
        glowColor={theme.colors.primary}
      />
    </AbsoluteFill>
  );
};

/* ── Segment: Punchline ──────────────────────────────────── */
const HookPunchline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const springAnim = scaleSpring(frame, fps, 0, {
    damping: 12,
    stiffness: 100,
  });

  const zoom = interpolate(frame, [0, 45], [1, 1.04], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        transform: `scale(${zoom})`,
      }}
    >
      {/* Main text */}
      <div
        style={{
          ...springAnim,
          fontFamily: fontFamilies.title,
          fontSize: 96,
          fontWeight: 700,
          background: theme.gradients.primary,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${20 + glow * 60}px ${theme.colors.primary}44)`,
          letterSpacing: "-0.02em",
        }}
      >
        这就是 Jarvis Mode
      </div>

      {/* Subtitle tagline */}
      <div
        style={{
          ...fadeSlideUp(frame, fps, 15, 20),
          fontFamily: fontFamilies.body,
          fontSize: 28,
          color: theme.colors.muted,
          letterSpacing: "0.1em",
        }}
      >
        AI 信息压缩引擎
      </div>
    </AbsoluteFill>
  );
};
