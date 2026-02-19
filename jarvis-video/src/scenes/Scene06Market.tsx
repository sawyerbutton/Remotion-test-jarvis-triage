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
import { SectionHeader } from "../components/SectionHeader";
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

export const Scene06Market: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="accent" />
      <ParticleField density={55} speed={0.7} color={theme.colors.primary} maxSize={3} />
      <Vignette />

      <Sequence from={15} durationInFrames={95} premountFor={10}>
        <SegmentFade endFade={75}>
          <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <SectionHeader
              label="MARKET"
              title="三个正在爆发的市场交汇"
              subtitle="没有其他产品同时覆盖这三个领域"
            />
          </AbsoluteFill>
        </SegmentFade>
      </Sequence>

      <Sequence from={100} durationInFrames={516} premountFor={10}>
        <SegmentFade endFade={496}><VennDiagram /></SegmentFade>
      </Sequence>

      <Sequence from={606} durationInFrames={279} premountFor={10}>
        <SegmentFade endFade={259}><TimingSignals /></SegmentFade>
      </Sequence>

      <Sequence from={875} durationInFrames={347} premountFor={10}>
        <UserPersonas />
      </Sequence>
    </AbsoluteFill>
  );
};

const SegmentFade: React.FC<{ children: React.ReactNode; endFade: number }> = ({ children, endFade }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, 18) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const VennDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);

  const circles = [
    { label: "AI Agent 市场", value: "$78.4亿", growth: "CAGR 46.3%", color: "#6366f1", cx: 960, cy: 320 },
    { label: "语音AI市场", value: "$183.9亿", growth: "CAGR 22.4%", color: "#06b6d4", cx: 760, cy: 620 },
    { label: "AR智能眼镜市场", value: "$24.6亿", growth: "CAGR 24.2%", color: "#8b5cf6", cx: 1160, cy: 620 },
  ];

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        {circles.map((c, i) => {
          const delay = i * 35;
          const r = interpolate(Math.max(0, frame - delay), [0, 35], [0, 220], {
            extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
          });
          const op = fadeIn(frame, delay, 20);
          return (
            <g key={i} opacity={op}>
              <circle cx={c.cx} cy={c.cy} r={r}
                fill={`${c.color}18`} stroke={c.color} strokeWidth={2} />
              <text x={c.cx} y={c.cy - 35} textAnchor="middle"
                fill={c.color} fontSize={22} fontWeight={700} fontFamily="Inter, Noto Sans SC, sans-serif">
                {c.label}
              </text>
              <text x={c.cx} y={c.cy + 5} textAnchor="middle"
                fill={theme.colors.text} fontSize={32} fontWeight={700} fontFamily="Inter, Noto Sans SC, sans-serif">
                {countUpValue(frame, fps, c.value, delay + 15, 50)}
              </text>
              <text x={c.cx} y={c.cy + 38} textAnchor="middle"
                fill={theme.colors.muted} fontSize={17} fontFamily="Inter, Noto Sans SC, sans-serif">
                {c.growth}
              </text>
            </g>
          );
        })}

        {/* Center: Jarvis Mode */}
        <g opacity={fadeIn(frame, 110, 25)}>
          <circle cx={960} cy={520} r={55 + glow * 15}
            fill={`${theme.colors.warning}22`}
            stroke={theme.colors.warning} strokeWidth={2} />
          <text x={960} y={515} textAnchor="middle"
            fill={theme.colors.warning} fontSize={15} fontWeight={700} fontFamily="Inter, sans-serif">
            ★ Jarvis
          </text>
          <text x={960} y={535} textAnchor="middle"
            fill={theme.colors.warning} fontSize={15} fontWeight={700} fontFamily="Inter, sans-serif">
            Mode ★
          </text>
        </g>

        {/* Radial burst from center */}
        {Array.from({ length: 12 }).map((_, lineIdx) => {
          const burstDelay = 120 + lineIdx * 2;
          const angle = (lineIdx * 30 * Math.PI) / 180;
          const burstProgress = interpolate(Math.max(0, frame - burstDelay), [0, 20], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const innerR = 70;
          const outerR = 70 + burstProgress * 60;
          const burstOpacity = interpolate(burstProgress, [0, 0.3, 1], [0, 0.5, 0], {
            extrapolateRight: 'clamp',
          });
          return (
            <line key={`burst-${lineIdx}`}
              x1={960 + Math.cos(angle) * innerR}
              y1={520 + Math.sin(angle) * innerR}
              x2={960 + Math.cos(angle) * outerR}
              y2={520 + Math.sin(angle) * outerR}
              stroke={theme.colors.warning}
              strokeWidth={2}
              opacity={burstOpacity}
            />
          );
        })}
      </svg>

      {/* White micro-flash at convergence */}
      <AbsoluteFill style={{
        background: '#ffffff',
        opacity: interpolate(frame, [130, 135, 140], [0, 0.05, 0], {
          extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        }),
        pointerEvents: 'none',
      }} />
    </AbsoluteFill>
  );
};

const TimingSignals: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const signals = [
    { icon: "rocket", title: "AI Agent 成熟", detail: "Claude Code 5个月 $4亿 ARR" },
    { icon: "mic", title: "语音AI突破", detail: "对话延迟 <100ms" },
    { icon: "glasses", title: "AR眼镜平民化", detail: "Even G1 日常佩戴可行" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 28, padding: "0 180px",
      }}
    >
      <div style={{
        ...fadeSlideUp(frame, fps, 0),
        fontFamily: fontFamilies.title, fontSize: 42, fontWeight: 700,
        color: theme.colors.text, marginBottom: 16,
      }}>
        为什么是现在？
      </div>

      <div style={{ display: "flex", gap: 32, width: "100%" }}>
        {signals.map((s, i) => {
          const delay = 12 + i * 28;
          const enterY = interpolate(Math.max(0, frame - delay), [0, 25], [40, 0], {
            extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
          });
          return (
            <div key={i} style={{
              opacity: fadeIn(frame, delay, 20),
              transform: `translateY(${enterY}px)`,
              flex: 1,
              background: `linear-gradient(160deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
              borderRadius: 20, padding: "32px 28px",
              border: `1px solid ${theme.colors.surfaceLight}`,
              boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
              textAlign: "center",
            }}>
              <div style={{ marginBottom: 16 }}>
                <Icon name={s.icon} size={56} color="#06b6d4" />
              </div>
              <div style={{
                fontFamily: fontFamilies.title, fontSize: 24, fontWeight: 700,
                color: theme.colors.text, marginBottom: 10,
              }}>{s.title}</div>
              <div style={{
                fontFamily: fontFamilies.body, fontSize: 20, color: theme.colors.accent, fontWeight: 500,
              }}>{s.detail}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const UserPersonas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const personas = [
    { icon: "person", label: "技术创始人", scale: "百万级" },
    { icon: "globe", label: "远程开发者", scale: "千万级" },
    { icon: "bell", label: "On-Call工程师", scale: "百万级" },
    { icon: "glasses", label: "AR早期采用者", scale: "快速增长" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center",
        gap: 28, padding: "0 200px",
      }}
    >
      {personas.map((p, i) => {
        const delay = i * 15;
        const enterY = interpolate(Math.max(0, frame - delay), [0, 22], [35, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });
        return (
          <div key={i} style={{
            opacity: fadeIn(frame, delay, 18),
            transform: `translateY(${enterY}px)`,
            background: `linear-gradient(160deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
            borderRadius: 20, padding: "28px 24px", textAlign: "center",
            border: `1px solid ${theme.colors.surfaceLight}`,
            boxShadow: "0 8px 30px rgba(0,0,0,0.2)", flex: 1,
          }}>
            <div style={{ marginBottom: 14 }}>
              <Icon name={p.icon} size={52} color="#6366f1" />
            </div>
            <div style={{
              fontFamily: fontFamilies.title, fontSize: 22, fontWeight: 700,
              color: theme.colors.text, marginBottom: 6,
            }}>{p.label}</div>
            <div style={{
              fontFamily: fontFamilies.mono, fontSize: 15, color: theme.colors.accent, fontWeight: 500,
            }}>{p.scale}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
