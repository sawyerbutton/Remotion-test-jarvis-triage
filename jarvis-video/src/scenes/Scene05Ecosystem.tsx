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
import { ParticleField } from "../components/ParticleField";
import {
  fadeSlideUp,
  fadeIn,
  fadeOut,
  scaleSpring,
  countUpValue,
  glowPulse,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";
import { Icon } from "../components/Icon";

export const Scene05Ecosystem: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <ParticleField density={50} speed={0.7} color={theme.colors.accent} maxSize={2.5} />
      <Vignette />

      <Sequence from={15} durationInFrames={116} premountFor={10}>
        <SegmentFade endFade={96}><PlatformIntro /></SegmentFade>
      </Sequence>

      <Sequence from={121} durationInFrames={335} premountFor={10}>
        <SegmentFade endFade={315}><LayeredArchitecture /></SegmentFade>
      </Sequence>

      <Sequence from={446} durationInFrames={246} premountFor={10}>
        <AdvantageGrid />
      </Sequence>
    </AbsoluteFill>
  );
};

const SegmentFade: React.FC<{ children: React.ReactNode; endFade: number }> = ({ children, endFade }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, 18) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const PlatformIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const stats = [
    { value: "145K+", label: "GitHub Stars" },
    { value: "20K+", label: "Forks" },
    { value: "50+", label: "集成通道" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 20,
      }}
    >
      <div style={{
        ...scaleSpring(frame, fps, 0, { damping: 12 }),
        fontFamily: fontFamilies.title, fontSize: 80, fontWeight: 700,
        background: theme.gradients.primary,
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        filter: `drop-shadow(0 0 ${20 + glow * 20}px ${theme.colors.primary}33)`,
        letterSpacing: "-0.02em",
      }}>
        OpenClaw
      </div>
      <div style={{
        ...fadeSlideUp(frame, fps, 10),
        fontFamily: fontFamilies.body, fontSize: 30, color: theme.colors.muted,
      }}>
        2026年最火的开源AI Agent
      </div>
      <div style={{ display: "flex", gap: 72, marginTop: 28 }}>
        {stats.map((stat, i) => {
          const bounceScale = i === 0
            ? spring({
                frame: Math.max(0, frame - 70),
                fps,
                config: { damping: 8, stiffness: 200, mass: 0.8 },
              })
            : 1;
          const finalScale = i === 0
            ? interpolate(bounceScale, [0, 1], [0.8, 1], { extrapolateRight: 'clamp' })
            : 1;

          return (
            <div key={i} style={{ ...fadeSlideUp(frame, fps, 20 + i * 12), textAlign: "center" }}>
              <div style={{
                fontFamily: fontFamilies.title, fontSize: 56, fontWeight: 700,
                color: theme.colors.text,
                transform: `scale(${finalScale})`,
              }}>
                {countUpValue(frame, fps, stat.value, 25 + i * 12, 50)}
              </div>
              <div style={{
                fontFamily: fontFamilies.body, fontSize: 20, color: theme.colors.muted, marginTop: 4,
              }}>
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Ripple effect for 145K stat */}
      {[0, 1, 2].map((ringIdx) => {
        const ringDelay = 72 + ringIdx * 8;
        const ringProgress = interpolate(Math.max(0, frame - ringDelay), [0, 30], [0, 1], {
          extrapolateRight: 'clamp',
        });
        const ringScale = 1 + ringProgress * 0.5;
        const ringOpacity = interpolate(ringProgress, [0, 0.3, 1], [0, 0.3, 0], {
          extrapolateRight: 'clamp',
        });
        return (
          <div key={ringIdx} style={{
            position: 'absolute',
            left: '50%', top: '60%',
            transform: `translate(-50%, -50%) scale(${ringScale})`,
            width: 120, height: 120, borderRadius: '50%',
            border: `2px solid ${theme.colors.accent}`,
            opacity: ringOpacity,
            pointerEvents: 'none' as const,
          }} />
        );
      })}
    </AbsoluteFill>
  );
};

const LayeredArchitecture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const layers = [
    { name: "AI Models", items: ["Claude Code", "GPT-4o", "Gemini", "其他模型"], color: "#475569", hl: false },
    { name: "Jarvis Triage — 信息压缩层", items: ["分诊 & 压缩"], color: "#6366f1", hl: true },
    { name: "Output", items: ["Voice Engine (TTS)", "AR HUD (G1/BLE)"], color: "#8b5cf6", hl: false },
    { name: "Channels", items: ["WhatsApp", "Telegram", "Slack", "50+ 集成"], color: "#475569", hl: false },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "0 220px", gap: 0,
      }}
    >
      <div style={{
        ...fadeSlideUp(frame, fps, 0),
        fontFamily: fontFamilies.title, fontSize: 38, fontWeight: 700,
        color: theme.colors.text, marginBottom: 40, textAlign: "center",
      }}>
        Jarvis Mode 在 OpenClaw 中的位置
      </div>

      {layers.map((layer, i) => {
        const delay = 15 + i * 35;
        const enterY = interpolate(Math.max(0, frame - delay), [0, 25], [30, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });

        return (
          <div key={i} style={{
            opacity: fadeIn(frame, delay, 18),
            transform: `translateY(${enterY}px)`,
            width: "100%",
            background: layer.hl
              ? `linear-gradient(90deg, ${layer.color}20, ${layer.color}10)`
              : `${layer.color}0d`,
            border: `1.5px solid ${layer.hl ? layer.color : `${layer.color}33`}`,
            borderRadius: i === 0 ? "18px 18px 0 0" : i === layers.length - 1 ? "0 0 18px 18px" : 0,
            borderTop: i > 0 ? "none" : undefined,
            padding: "22px 36px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            boxShadow: layer.hl
              ? `0 0 ${20 + glow * 15}px ${layer.color}22, inset 0 0 10px ${layer.color}08`
              : "none",
          }}>
            <div style={{
              fontFamily: fontFamilies.title, fontSize: 22, fontWeight: 700,
              color: layer.hl ? layer.color : theme.colors.text,
              display: "flex", alignItems: "center", gap: 8,
            }}>
              {layer.hl && <span style={{
                display: "inline-block", width: 8, height: 8, borderRadius: "50%",
                background: layer.color, boxShadow: `0 0 8px ${layer.color}`,
              }} />}
              {layer.name}
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {layer.items.map((item, j) => (
                <div key={j} style={{
                  opacity: fadeIn(frame, delay + 12 + j * 6, 10),
                  fontFamily: fontFamilies.body, fontSize: 17,
                  color: theme.colors.muted,
                  background: `${theme.colors.surface}88`,
                  borderRadius: 8, padding: "6px 16px",
                }}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const AdvantageGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { icon: "book", label: "开源 MIT", detail: "社区驱动" },
    { icon: "link", label: "50+ 集成", detail: "全渠道覆盖" },
    { icon: "refresh", label: "模型无关", detail: "通用适用" },
    { icon: "users", label: "145K Stars", detail: "庞大社区" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center",
        gap: 28, padding: "0 180px",
      }}
    >
      {items.map((item, i) => {
        const delay = i * 15;
        const enterY = interpolate(Math.max(0, frame - delay), [0, 25], [40, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });
        return (
          <div key={i} style={{
            opacity: fadeIn(frame, delay, 20),
            transform: `translateY(${enterY}px)`,
            background: `linear-gradient(160deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
            borderRadius: 20, padding: "32px 28px", textAlign: "center",
            border: `1px solid ${theme.colors.surfaceLight}`,
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
            flex: 1,
          }}>
            <div style={{ marginBottom: 14 }}>
              <Icon name={item.icon} size={52} color="#6366f1" />
            </div>
            <div style={{
              fontFamily: fontFamilies.title, fontSize: 24, fontWeight: 700,
              color: theme.colors.text,
            }}>{item.label}</div>
            <div style={{
              fontFamily: fontFamilies.body, fontSize: 17, color: theme.colors.muted, marginTop: 6,
            }}>{item.detail}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
