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
  typewriterText,
  glowPulse,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";
import { Icon } from "../components/Icon";

export const Scene04HowItWorks: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <ParticleField density={45} speed={0.6} color={theme.colors.accent} maxSize={2.5} />
      <Vignette />

      <Sequence from={15} durationInFrames={95} premountFor={10}>
        <SegmentFade endFade={75}>
          <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <SectionHeader
              label="HOW IT WORKS"
              title="Level 4 串行决策流"
              subtitle="用户在走路，一次一个决策"
            />
          </AbsoluteFill>
        </SegmentFade>
      </Sequence>

      <Sequence from={100} durationInFrames={482} premountFor={10}>
        <SegmentFade endFade={462}>
          <StepByStep />
        </SegmentFade>
      </Sequence>

      <Sequence from={572} durationInFrames={369} premountFor={10}>
        <TechBadge />
      </Sequence>
    </AbsoluteFill>
  );
};

const SegmentFade: React.FC<{ children: React.ReactNode; endFade: number }> = ({ children, endFade }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, 18) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const StepByStep: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    { n: 1, title: "结构提取", icon: "search", details: ["识别方案总步骤数", "分析步骤间依赖", "每步压缩为一句话"], hl: false },
    { n: 2, title: "决策点提取", icon: "question", details: ["找出需要选择的步骤", "生成2-3个选项", "标注核心差异"], hl: false },
    { n: 3, title: "风险识别", icon: "warning", details: ["标记破坏性操作", "标记前置条件", "标记不可逆操作"], hl: false },
    { n: 4, title: "串行审批", icon: "check", details: ["一次一个决策", "语音回答自动推进", "风险摘要+最终确认"], hl: true },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        padding: "0 100px",
      }}
    >
      {steps.map((step, i) => {
        const delay = i * 65;
        const enterY = interpolate(Math.max(0, frame - delay), [0, 30], [50, 0], {
          extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
        });
        const enterOp = fadeIn(frame, delay, 25);
        const hlScale = step.hl ? interpolate(Math.max(0, frame - delay), [0, 35], [0.92, 1], {
          extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
        }) : 1;

        // Connector arrow between steps
        const connector = i > 0 ? (
          <div style={{
            opacity: fadeIn(frame, delay - 25, 15),
            display: "flex", alignItems: "center",
            filter: step.hl ? `drop-shadow(0 0 8px ${theme.colors.primary}66)` : 'none',
          }}>
            <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke={theme.colors.primary} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.5}>
              <path d="M9 6l6 6-6 6" />
            </svg>
          </div>
        ) : null;

        return (
          <React.Fragment key={step.n}>
            {connector}
            <div
              style={{
                opacity: enterOp,
                transform: `translateY(${enterY}px) scale(${hlScale})`,
                background: step.hl
                  ? `linear-gradient(160deg, ${theme.colors.primary}15, ${theme.colors.secondary}10)`
                  : `linear-gradient(160deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
                borderRadius: 22,
                padding: "30px 26px",
                width: 260,
                border: `1.5px solid ${step.hl ? theme.colors.primary : theme.colors.surfaceLight}`,
                boxShadow: step.hl
                  ? `0 0 30px ${theme.colors.primary}15, 0 8px 30px rgba(0,0,0,0.3)`
                  : "0 8px 30px rgba(0,0,0,0.2)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Icon name={step.icon} size={40} color={step.hl ? "#6366f1" : "#06b6d4"} />
                <div>
                  <div style={{
                    fontFamily: fontFamilies.mono, fontSize: 13,
                    color: step.hl ? theme.colors.primary : theme.colors.accent,
                    fontWeight: 600,
                  }}>
                    STEP {step.n}
                  </div>
                  <div style={{
                    fontFamily: fontFamilies.title, fontSize: 24, fontWeight: 700,
                    color: theme.colors.text,
                  }}>
                    {step.title}
                  </div>
                </div>
              </div>

              {step.details.map((d, j) => (
                <div key={j} style={{
                  opacity: fadeIn(frame, delay + 25 + j * 10, 12),
                  fontFamily: fontFamilies.body, fontSize: 16,
                  color: theme.colors.muted, paddingLeft: 8,
                }}>
                  • {d}
                </div>
              ))}
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

const TechBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);
  const codeSnippet = "ln -s /path/to/jarvis-triage ~/.openclaw/skills/";

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
      }}
    >
      <div
        style={{
          ...scaleSpring(frame, fps, 0, { damping: 15 }),
          background: theme.gradients.accent,
          borderRadius: 100,
          padding: "14px 48px",
          fontFamily: fontFamilies.title,
          fontSize: 24,
          fontWeight: 700,
          color: "white",
          boxShadow: `0 0 ${15 + glow * 20}px ${theme.colors.accent}33`,
        }}
      >
        纯 Prompt 驱动
      </div>

      <div style={{
        ...fadeSlideUp(frame, fps, 12),
        fontFamily: fontFamilies.title, fontSize: 52, fontWeight: 700,
        color: theme.colors.text, letterSpacing: "-0.01em",
      }}>
        零代码 · 即插即用
      </div>

      <div style={{ display: "flex", gap: 40, marginTop: 8 }}>
        {["一行命令安装到 OpenClaw", "随AI模型升级自动增强", "社区可贡献改进"].map((p, i) => (
          <div key={i} style={{
            ...fadeSlideUp(frame, fps, 25 + i * 10),
            fontFamily: fontFamilies.body, fontSize: 22,
            color: theme.colors.muted, display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ color: theme.colors.success }}>✓</span> {p}
          </div>
        ))}
      </div>

      <div style={{
        ...fadeSlideUp(frame, fps, 55),
        marginTop: 20,
        background: "linear-gradient(180deg, #1e1f2e, #16171f)",
        borderRadius: 14, padding: "18px 36px",
        fontFamily: fontFamilies.mono, fontSize: 22,
        color: theme.colors.accent,
        border: `1px solid #2a2b3d`,
        boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
      }}>
        <span style={{ color: theme.colors.muted }}>$</span>{" "}
        {typewriterText(frame, fps, codeSnippet, 60, 1.5)}
        <span style={{
          display: "inline-block", width: 10, height: 22,
          background: theme.colors.accent, marginLeft: 4,
          opacity: Math.sin(frame * 0.3) > 0 ? 0.8 : 0, borderRadius: 1,
        }} />
      </div>
    </AbsoluteFill>
  );
};
