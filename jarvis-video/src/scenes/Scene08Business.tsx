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
import { SectionHeader } from "../components/SectionHeader";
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

export const Scene08Business: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <ParticleField density={45} speed={0.5} color={theme.colors.secondary} maxSize={2} />
      <Vignette />

      <Sequence from={15} durationInFrames={113} premountFor={10}>
        <SegmentFade endFade={93}>
          <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <SectionHeader label="BUSINESS MODEL" title="混合路径商业模式" subtitle="从纯开源到 SaaS 到硬件合作" />
          </AbsoluteFill>
        </SegmentFade>
      </Sequence>

      <Sequence from={118} durationInFrames={331} premountFor={10}>
        <SegmentFade endFade={311}><ProgressionChart /></SegmentFade>
      </Sequence>

      <Sequence from={439} durationInFrames={315} premountFor={10}>
        <PricingTiers />
      </Sequence>
    </AbsoluteFill>
  );
};

const SegmentFade: React.FC<{ children: React.ReactNode; endFade: number }> = ({ children, endFade }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, 18) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const ProgressionChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phases = [
    { phase: "Phase 0-1", strategy: "纯开源", goal: "建立社区和口碑", icon: "seedling", color: "#22c55e" },
    { phase: "Phase 2", strategy: "SaaS增值", goal: "语音+AR云端服务收费", icon: "chartUp", color: "#6366f1" },
    { phase: "Phase 3+", strategy: "硬件合作", goal: "AR生态深度绑定", icon: "rocket", color: "#f59e0b" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center",
        gap: 32, padding: "0 180px",
      }}
    >
      {phases.map((p, i) => {
        const delay = i * 40;
        const enterY = interpolate(Math.max(0, frame - delay), [0, 28], [45, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });

        return (
          <React.Fragment key={i}>
            {i > 0 && (
              <div style={{ opacity: fadeIn(frame, delay - 15, 15), display: "flex", alignItems: "center" }}>
                <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke={theme.colors.muted} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.5}>
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </div>
            )}
            <div style={{
              opacity: fadeIn(frame, delay, 22),
              transform: `translateY(${enterY}px)`,
              background: `${p.color}0d`,
              borderRadius: 24, padding: "40px 32px", textAlign: "center",
              border: `1.5px solid ${p.color}33`,
              boxShadow: "0 10px 35px rgba(0,0,0,0.2)", flex: 1,
            }}>
              <div style={{ marginBottom: 16 }}>
                <Icon name={p.icon} size={56} color={p.color} />
              </div>
              <div style={{
                fontFamily: fontFamilies.mono, fontSize: 16, color: p.color, fontWeight: 600, marginBottom: 10,
              }}>{p.phase}</div>
              <div style={{
                fontFamily: fontFamilies.title, fontSize: 30, fontWeight: 700,
                color: theme.colors.text, marginBottom: 10,
              }}>{p.strategy}</div>
              <div style={{
                fontFamily: fontFamilies.body, fontSize: 20, color: theme.colors.muted,
              }}>{p.goal}</div>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

const PricingTiers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const tiers = [
    { name: "Free", price: "免费", feature: "核心分诊（本地运行）", color: "#64748b", hl: false },
    { name: "Pro", price: "$9.9/月", feature: "云端托管 + 语音 + 分析", color: "#6366f1", hl: true },
    { name: "Team", price: "$29.9/人/月", feature: "团队协作 + 审批流转", color: "#8b5cf6", hl: false },
    { name: "Enterprise", price: "定制", feature: "私有部署 + 定制规则", color: "#f59e0b", hl: false },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center",
        gap: 24, padding: "0 160px",
      }}
    >
      {tiers.map((t, i) => {
        const delay = i * 20;
        const enterY = interpolate(Math.max(0, frame - delay), [0, 28], [50, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });

        const badgeBounce = spring({
          frame: Math.max(0, frame - delay - 5),
          fps,
          config: { damping: 8, stiffness: 200, mass: 0.6 },
        });

        return (
          <div key={i} style={{
            opacity: fadeIn(frame, delay, 22),
            transform: `translateY(${enterY}px) scale(${t.hl ? 1.05 : 1})`,
            background: t.hl
              ? `linear-gradient(160deg, ${t.color}18, ${t.color}08)`
              : `linear-gradient(160deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
            borderRadius: 24, padding: t.hl ? "44px 32px" : "36px 28px",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
            border: `1.5px solid ${t.hl ? t.color : theme.colors.surfaceLight}`,
            boxShadow: t.hl
              ? `0 0 ${20 + glow * 15}px ${t.color}22, 0 12px 40px rgba(0,0,0,0.3)`
              : "0 8px 30px rgba(0,0,0,0.2)",
            flex: 1, minHeight: t.hl ? 320 : 280,
            position: t.hl ? 'relative' as const : undefined,
            overflow: t.hl ? 'hidden' as const : undefined,
          }}>
            {t.hl && (
              <div style={{
                position: 'absolute',
                top: 0, bottom: 0,
                width: 60,
                left: `${interpolate(Math.max(0, frame - delay - 10), [0, 40], [-20, 110], { extrapolateRight: 'clamp' })}%`,
                background: `linear-gradient(90deg, transparent, ${t.color}15, transparent)`,
                pointerEvents: 'none' as const,
              }} />
            )}
            {t.hl && (
              <div style={{
                background: t.color, borderRadius: 100, padding: "4px 18px",
                fontFamily: fontFamilies.title, fontSize: 13, fontWeight: 600,
                color: "white", marginBottom: 4,
                transform: `scale(${badgeBounce})`,
              }}>
                推荐
              </div>
            )}
            <div style={{
              fontFamily: fontFamilies.title, fontSize: 26, fontWeight: 700, color: t.color,
            }}>{t.name}</div>
            <div style={{
              fontFamily: fontFamilies.title, fontSize: t.hl ? 44 : 36, fontWeight: 700,
              color: theme.colors.text,
            }}>{t.price}</div>
            <div style={{
              fontFamily: fontFamilies.body, fontSize: 18, color: theme.colors.muted,
              textAlign: "center", marginTop: 8, lineHeight: 1.5,
            }}>{t.feature}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
