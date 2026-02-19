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
import { SectionHeader } from "../components/SectionHeader";
import {
  fadeSlideUp,
  fadeIn,
  fadeOut,
  scaleSpring,
  slideInLeft,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";
import { Icon } from "../components/Icon";
import { ParticleField } from "../components/ParticleField";

export const Scene09Competition: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="cold" />
      <ParticleField density={25} speed={0.4} color="#ef4444" maxSize={2} />
      <Vignette intensity={0.45} />

      <Sequence from={15} durationInFrames={45} premountFor={10}>
        <SegmentFade endFade={25}>
          <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <SectionHeader label="COMPETITION" title="为什么现有方案不够？" />
          </AbsoluteFill>
        </SegmentFade>
      </Sequence>

      <Sequence from={50} durationInFrames={337} premountFor={10}>
        <SegmentFade endFade={317}><ComparisonMatrix /></SegmentFade>
      </Sequence>

      <Sequence from={377} durationInFrames={352} premountFor={10}>
        <MoatIcons />
      </Sequence>
    </AbsoluteFill>
  );
};

const SegmentFade: React.FC<{ children: React.ReactNode; endFade: number }> = ({ children, endFade }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, 18) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const ComparisonMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const competitors = [
    { name: "GitHub Copilot", does: "IDE内AI对话", missing: "绑定屏幕", icon: "wrench" },
    { name: "Siri / Assistant", does: "通用语音助手", missing: "不理解代码", icon: "chatVoice" },
    { name: "Slack Bot", does: "消息通道", missing: "信息未压缩", icon: "chat" },
    { name: "Cursor", does: "AI编程编辑器", missing: "完全桌面端", icon: "keyboard" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "0 180px",
      }}
    >
      {/* Header */}
      <div style={{
        display: "flex", width: "100%",
        opacity: fadeIn(frame, 0, 12),
        background: `linear-gradient(90deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
        borderRadius: "18px 18px 0 0", padding: "18px 28px",
      }}>
        {["", "产品", "能做什么", "缺什么"].map((col, i) => (
          <div key={i} style={{
            flex: i === 0 ? 0.4 : 1,
            fontFamily: fontFamilies.title, fontSize: 18, fontWeight: 700,
            color: i === 3 ? "#ef4444" : theme.colors.text, textAlign: "center",
          }}>{col}</div>
        ))}
      </div>

      {/* Rows */}
      {competitors.map((c, i) => {
        const delay = 10 + i * 28;
        const rowAnim = slideInLeft(frame, fps, delay);
        return (
          <div key={i} style={{
            ...rowAnim, display: "flex", width: "100%",
            padding: "16px 28px",
            borderTop: `1px solid ${theme.colors.surfaceLight}`,
            background: i % 2 === 0 ? "transparent" : `${theme.colors.surface}33`,
            alignItems: "center",
          }}>
            <div style={{ flex: 0.4, display: "flex", justifyContent: "center" }}>
              <Icon name={c.icon} size={38} color="#94a3b8" />
            </div>
            <div style={{
              flex: 1, fontFamily: fontFamilies.title, fontSize: 22, fontWeight: 600,
              color: theme.colors.text, textAlign: "center",
            }}>{c.name}</div>
            <div style={{
              flex: 1, fontFamily: fontFamilies.body, fontSize: 19, color: theme.colors.muted, textAlign: "center",
            }}>{c.does}</div>
            <div style={{
              flex: 1, fontFamily: fontFamilies.body, fontSize: 19,
              color: "#ef4444", textAlign: "center", fontWeight: 600,
            }}>✗ {c.missing}</div>
          </div>
        );
      })}

      {/* Our product */}
      <div style={{
        ...fadeSlideUp(frame, fps, 125),
        display: "flex", width: "100%", padding: "20px 28px",
        borderTop: `2px solid ${theme.colors.primary}`,
        background: `linear-gradient(90deg, ${theme.colors.primary}12, ${theme.colors.primary}06)`,
        borderRadius: "0 0 18px 18px", alignItems: "center",
        position: 'relative', overflow: 'hidden',
        boxShadow: `0 0 ${15 + Math.sin(frame * 0.08) * 10}px ${theme.colors.primary}22`,
      }}>
        {/* Green sweep highlight on Jarvis row */}
        <div style={{
          position: 'absolute',
          top: 0, bottom: 0, left: 0,
          width: `${interpolate(Math.max(0, frame - 130), [0, 25], [0, 100], { extrapolateRight: 'clamp' })}%`,
          background: `linear-gradient(90deg, ${theme.colors.success}08, transparent)`,
          borderRadius: '0 0 18px 18px',
          pointerEvents: 'none' as const,
        }} />
        <div style={{ flex: 0.4, display: "flex", justifyContent: "center" }}>
          <Icon name="zap" size={38} color="#6366f1" />
        </div>
        <div style={{
          flex: 1, fontFamily: fontFamilies.title, fontSize: 24, fontWeight: 700,
          color: theme.colors.primary, textAlign: "center",
        }}>Jarvis Triage</div>
        <div style={{
          flex: 2, fontFamily: fontFamilies.title, fontSize: 22, fontWeight: 600,
          color: theme.colors.success, textAlign: "center",
        }}>✓ AI输出 → 语音+AR 交付</div>
      </div>
    </AbsoluteFill>
  );
};

const MoatIcons: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const moats = [
    { icon: "building", label: "信息设计壁垒", detail: "五级分诊+串行决策" },
    { icon: "link", label: "OpenClaw生态", detail: "145K Stars网络效应" },
    { icon: "brain", label: "Prompt积累", detail: "真实场景验证" },
    { icon: "flag", label: "中文优先", detail: "被忽视的市场" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 28,
      }}
    >
      <div style={{
        ...fadeSlideUp(frame, fps, 0),
        fontFamily: fontFamilies.title, fontSize: 42, fontWeight: 700,
        color: theme.colors.text, marginBottom: 20,
      }}>四重护城河</div>

      <div style={{ display: "flex", gap: 28, padding: "0 180px" }}>
        {moats.map((m, i) => {
          const delay = 15 + i * 22;
          const enterY = interpolate(Math.max(0, frame - delay), [0, 25], [40, 0], {
            extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
          });
          return (
            <div key={i} style={{
              opacity: fadeIn(frame, delay, 20),
              transform: `translateY(${enterY}px)`,
              background: `linear-gradient(160deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
              borderRadius: 20, padding: "32px 24px", textAlign: "center",
              border: `1px solid ${theme.colors.surfaceLight}`,
              boxShadow: "0 8px 30px rgba(0,0,0,0.2)", flex: 1,
            }}>
              <div style={{ marginBottom: 14 }}>
                <Icon name={m.icon} size={56} color="#6366f1" />
              </div>
              <div style={{
                fontFamily: fontFamilies.title, fontSize: 22, fontWeight: 700,
                color: theme.colors.text, marginBottom: 8,
              }}>{m.label}</div>
              <div style={{
                fontFamily: fontFamilies.body, fontSize: 17, color: theme.colors.muted,
              }}>{m.detail}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
