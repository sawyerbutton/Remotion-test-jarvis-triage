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
  dashDraw,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";

export const Scene07Roadmap: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <ParticleField density={45} speed={0.5} color={theme.colors.success} maxSize={2} />
      <Vignette />

      <Sequence from={15} durationInFrames={45} premountFor={10}>
        <SegmentFade endFade={25}>
          <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <SectionHeader label="ROADMAP" title="产品路线图" subtitle="从核心分诊到全栈开源" />
          </AbsoluteFill>
        </SegmentFade>
      </Sequence>

      <Sequence from={50} durationInFrames={437} premountFor={10}>
        <SegmentFade endFade={417}><Timeline /></SegmentFade>
      </Sequence>

      <Sequence from={477} durationInFrames={249} premountFor={10}>
        <Milestones />
      </Sequence>
    </AbsoluteFill>
  );
};

const SegmentFade: React.FC<{ children: React.ReactNode; endFade: number }> = ({ children, endFade }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, 18) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phases = [
    { label: "Phase 0", time: "2026 Q1", status: "done", title: "核心分诊逻辑",
      items: ["五级分诊系统", "Level 4审批流", "中英双语", "Prompt驱动"], color: "#22c55e" },
    { label: "Phase 1", time: "2026 Q2", status: "next", title: "语音集成",
      items: ["Voice对接", "TTS合成", "语音识别", "延迟<100ms"], color: "#6366f1" },
    { label: "Phase 2", time: "2026 Q3-Q4", status: "planned", title: "AR HUD集成",
      items: ["Even G1 BLE", "AugmentOS SDK", "HUD布局优化"], color: "#8b5cf6" },
    { label: "Phase 3", time: "2027+", status: "vision", title: "全栈开源",
      items: ["完整SDK", "一键部署", "社区插件生态"], color: "#06b6d4" },
  ];

  const lineY = 540;
  const startX = 240;
  const gap = 380;

  return (
    <AbsoluteFill>
      {/* Horizontal line */}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line
          x1={startX - 20} y1={lineY} x2={startX + gap * 3 + 20} y2={lineY}
          stroke={theme.colors.surfaceLight} strokeWidth={2}
          {...dashDraw(frame, 10, 50, gap * 3 + 40)}
        />
        {phases.map((p, i) => {
          const x = startX + i * gap;
          const d = 20 + i * 55;
          return (
            <g key={i} opacity={fadeIn(frame, d, 12)}>
              <circle cx={x} cy={lineY} r={14} fill={p.color} />
              {p.status === "done" && (
                <g>
                  {/* Animated checkmark */}
                  <path
                    d={`M${x-6} ${lineY} L${x-2} ${lineY+5} L${x+7} ${lineY-5}`}
                    fill="none"
                    stroke="white"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={20}
                    strokeDashoffset={interpolate(Math.max(0, frame - d - 10), [0, 15], [20, 0], {
                      extrapolateRight: 'clamp',
                    })}
                  />
                </g>
              )}
              {p.status === "done" && (() => {
                const ringProgress = interpolate(Math.max(0, frame - d - 12), [0, 25], [0, 1], {
                  extrapolateRight: 'clamp',
                });
                const ringScale = 1 + ringProgress * 1.5;
                const ringOp = interpolate(ringProgress, [0, 0.3, 1], [0, 0.4, 0], { extrapolateRight: 'clamp' });
                return (
                  <circle cx={x} cy={lineY} r={14 * ringScale}
                    fill="none" stroke="#22c55e" strokeWidth={1.5} opacity={ringOp} />
                );
              })()}
            </g>
          );
        })}
      </svg>

      {/* Phase cards — alternating above/below */}
      {phases.map((p, i) => {
        const x = startX + i * gap;
        const d = 30 + i * 55;
        const above = i % 2 === 0;
        const enterY = interpolate(Math.max(0, frame - d), [0, 28], [above ? -30 : 30, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });

        return (
          <div key={i} style={{
            opacity: fadeIn(frame, d, 22),
            transform: `translateY(${enterY}px)`,
            position: "absolute",
            left: x - 155,
            top: above ? lineY - 310 : lineY + 45,
            width: 310,
            background: `${p.color}0d`,
            borderRadius: 18, padding: "20px 22px",
            border: `1px solid ${p.color}33`,
            boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontFamily: fontFamilies.mono, fontSize: 14, color: p.color, fontWeight: 700 }}>
                {p.label}
              </div>
              <div style={{ fontFamily: fontFamilies.mono, fontSize: 13, color: theme.colors.muted }}>
                {p.time}
              </div>
            </div>
            <div style={{
              fontFamily: fontFamilies.title, fontSize: 21, fontWeight: 700,
              color: theme.colors.text, marginBottom: 10,
            }}>{p.title}</div>
            {p.items.map((item, j) => (
              <div key={j} style={{
                opacity: fadeIn(frame, d + 12 + j * 6, 8),
                fontFamily: fontFamilies.body, fontSize: 15,
                color: theme.colors.muted, lineHeight: 1.7,
              }}>
                • {item}
              </div>
            ))}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Milestones: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const milestones = [
    { label: "MVP验证", metric: "审批成功率 >90%" },
    { label: "语音闭环", metric: "端到端延迟 <3秒" },
    { label: "AR原型", metric: "步行中完成审批" },
    { label: "社区采纳", metric: "日均使用 >100次" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        gap: 24, padding: "0 160px",
      }}
    >
      {milestones.map((ms, i) => {
        const delay = i * 15;
        const enterY = interpolate(Math.max(0, frame - delay), [0, 22], [30, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });
        return (
          <div key={i} style={{
            opacity: fadeIn(frame, delay, 18),
            transform: `translateY(${enterY}px)`,
            background: `linear-gradient(160deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
            borderRadius: 16, padding: "24px 24px", flex: 1, textAlign: "center",
            border: `1px solid ${theme.colors.surfaceLight}`,
            boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
          }}>
            <div style={{
              fontFamily: fontFamilies.title, fontSize: 20, fontWeight: 700,
              color: theme.colors.text, marginBottom: 10,
            }}>{ms.label}</div>
            <div style={{
              fontFamily: fontFamilies.mono, fontSize: 17, color: theme.colors.accent, fontWeight: 500,
            }}>{ms.metric}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
