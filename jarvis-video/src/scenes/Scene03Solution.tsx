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
import {
  fadeSlideUp,
  scaleSpring,
  fadeIn,
  fadeOut,
  dashDraw,
  barGrow,
  glowPulse,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";
import { Icon } from "../components/Icon";

export const Scene03Solution: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="accent" />
      <ParticleField density={45} speed={0.6} color={theme.colors.primary} maxSize={2.5} />
      <Vignette />

      <Sequence from={15} durationInFrames={252} premountFor={10}>
        <SolutionTitle />
      </Sequence>

      <Sequence from={257} durationInFrames={175} premountFor={10}>
        <FlowDiagram />
      </Sequence>

      <Sequence from={422} durationInFrames={430} premountFor={10}>
        <TriageLevels />
      </Sequence>
    </AbsoluteFill>
  );
};

const SolutionTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);
  const opacity = frame > 232 ? fadeOut(frame, 232, 18) : 1;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        opacity,
      }}
    >
      <div
        style={{
          opacity: fadeIn(frame, 0, 15),
          fontFamily: fontFamilies.mono,
          fontSize: 17,
          fontWeight: 600,
          color: theme.colors.accent,
          letterSpacing: "0.25em",
        }}
      >
        THE SOLUTION
      </div>
      <div
        style={{
          width: interpolate(Math.max(0, frame - 5), [0, 20], [0, 60], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
          height: 2,
          background: theme.gradients.accent,
          borderRadius: 1,
          marginBottom: 8,
        }}
      />
      <div
        style={{
          ...scaleSpring(frame, fps, 10, { damping: 15 }),
          fontFamily: fontFamilies.title,
          fontSize: 96,
          fontWeight: 700,
          background: theme.gradients.primary,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: `drop-shadow(0 0 ${20 + glow * 25}px ${theme.colors.primary}33)`,
          letterSpacing: "-0.02em",
        }}
      >
        Jarvis Triage
      </div>
      <div
        style={{
          ...fadeSlideUp(frame, fps, 20),
          fontFamily: fontFamilies.body,
          fontSize: 32,
          color: theme.colors.muted,
        }}
      >
        AI 的信息压缩引擎
      </div>
      <div
        style={{
          ...fadeSlideUp(frame, fps, 30),
          fontFamily: fontFamilies.body,
          fontSize: 24,
          color: theme.colors.text,
          marginTop: 4,
          background: `${theme.colors.surface}88`,
          padding: "8px 24px",
          borderRadius: 8,
        }}
      >
        将复杂AI输出 → 语音 + AR HUD
      </div>
    </AbsoluteFill>
  );
};

const FlowDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const glow = glowPulse(frame, fps);
  const opacity = frame > 155 ? fadeOut(frame, 155, 18) : 1;

  const nodes = [
    { id: "input", label: "AI Agent 输出", sub: "Claude Code / CI / 代码审查", icon: "robot", x: 960, y: 160, hl: false },
    { id: "triage", label: "Jarvis Triage", sub: "分级 → 压缩 → 决策提取", icon: "zap", x: 960, y: 460, hl: true },
    { id: "voice", label: "语音 ≤30秒", sub: "", icon: "speaker", x: 640, y: 740, hl: false },
    { id: "hud", label: "HUD ≤4行", sub: "", icon: "screen", x: 1280, y: 740, hl: false },
  ];

  const connections = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 1, to: 3 },
  ];

  return (
    <AbsoluteFill style={{ opacity }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <marker
            id="flow-arrow"
            markerWidth="12"
            markerHeight="10"
            refX="11"
            refY="5"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path d="M 0 0 L 12 5 L 0 10 Z" fill={theme.colors.primary} />
          </marker>
        </defs>
        {connections.map((conn, i) => {
          const fn = nodes[conn.from];
          const tn = nodes[conn.to];
          const d = 25 + i * 18;

          // Compute line endpoints
          const x1 = fn.x;
          const y1 = fn.y + 55;
          const x2 = tn.x;
          const y2 = tn.y - 55;
          const lineLen = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

          // Animated draw-in
          const drawProgress = interpolate(
            Math.max(0, frame - d), [0, 35], [0, 1],
            { extrapolateRight: "clamp" }
          );

          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={theme.colors.primary}
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={lineLen}
              strokeDashoffset={lineLen * (1 - drawProgress)}
              opacity={fadeIn(frame, d, 8)}
              markerEnd="url(#flow-arrow)"
            />
          );
        })}
      </svg>

      {nodes.map((node, i) => {
        const d = i * 25;
        const spring = scaleSpring(frame, fps, d, { damping: 15, stiffness: 100 });
        return (
          <div
            key={node.id}
            style={{
              ...spring,
              position: "absolute",
              left: node.x - 175,
              top: node.y - 48,
              width: 350,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              background: node.hl
                ? `linear-gradient(135deg, ${theme.colors.primary}18, ${theme.colors.secondary}18)`
                : `${theme.colors.surface}dd`,
              borderRadius: 18,
              padding: "22px 24px",
              border: `1.5px solid ${node.hl ? theme.colors.primary : theme.colors.surfaceLight}`,
              boxShadow: node.hl
                ? `0 0 ${25 + glow * 20}px ${theme.colors.primary}22, 0 8px 30px rgba(0,0,0,0.3)`
                : "0 8px 30px rgba(0,0,0,0.2)",
            }}
          >
            {node.icon && <Icon name={node.icon} size={40} color={node.hl ? "#6366f1" : "#94a3b8"} />}
            <div style={{
              fontFamily: fontFamilies.title,
              fontSize: 24, fontWeight: 700,
              color: node.hl ? theme.colors.text : theme.colors.text,
              textAlign: "center",
            }}>
              {node.label}
            </div>
            {node.sub && (
              <div style={{
                fontFamily: fontFamilies.body,
                fontSize: 16, color: theme.colors.muted, textAlign: "center",
              }}>
                {node.sub}
              </div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const TriageLevels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const levels = [
    { level: 0, name: "静默", color: "#475569", desc: "纯执行结果", action: "不输出", w: 15 },
    { level: 1, name: "通知", color: "#06b6d4", desc: "应知晓，无需行动", action: "1行HUD + 1句语音", w: 35 },
    { level: 2, name: "快速决策", color: "#6366f1", desc: "2-3个选项", action: "2-3行HUD + 简短语音", w: 55 },
    { level: 3, name: "信息决策", color: "#8b5cf6", desc: "需要上下文", action: "3-4行HUD + 30秒简报", w: 75 },
    { level: 4, name: "方案审批", color: "#f59e0b", desc: "完整方案审批", action: "结构化串行审批流", w: 100, hl: true },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 140px",
        gap: 14,
      }}
    >
      <div
        style={{
          ...fadeSlideUp(frame, fps, 0),
          fontFamily: fontFamilies.title,
          fontSize: 42,
          fontWeight: 700,
          color: theme.colors.text,
          marginBottom: 28,
        }}
      >
        五级分诊系统
      </div>

      {levels.map((lvl, i) => {
        const delay = 15 + i * 22;
        const anim = fadeSlideUp(frame, fps, delay, 25);
        const width = barGrow(frame, delay + 8, 30, lvl.w);
        const hlScale = (lvl as any).hl ? interpolate(
          Math.max(0, frame - (15 + i * 22 + 20)), [0, 15], [1, 1.03], { extrapolateRight: 'clamp' }
        ) : 1;

        return (
          <div
            key={lvl.level}
            style={{
              ...anim,
              display: "flex",
              alignItems: "center",
              width: "100%",
              gap: 16,
              padding: "10px 16px",
              background: (lvl as any).hl ? `${lvl.color}0a` : "transparent",
              borderRadius: 12,
              border: (lvl as any).hl ? `1px solid ${lvl.color}22` : "1px solid transparent",
              transform: `scale(${hlScale})`,
            }}
          >
            <div style={{
              fontFamily: fontFamilies.mono, fontSize: 22, fontWeight: 700,
              color: lvl.color, width: 40, textAlign: "center",
              background: `${lvl.color}15`, borderRadius: 8, padding: "4px 0",
            }}>
              L{lvl.level}
            </div>
            <div style={{
              fontFamily: fontFamilies.title, fontSize: 22, fontWeight: 700,
              color: theme.colors.text, width: 110,
            }}>
              {lvl.name}
            </div>
            <div style={{
              height: 32, width: `${width}%`, maxWidth: "35%",
              background: `linear-gradient(90deg, ${lvl.color}, ${lvl.color}66)`,
              borderRadius: 8,
              boxShadow: (lvl as any).hl ? `0 0 ${16 + Math.sin(frame * 0.1) * 8}px ${lvl.color}55` : "none",
            }} />
            <div style={{
              fontFamily: fontFamilies.body, fontSize: 19,
              color: theme.colors.muted, flex: 1,
            }}>
              {lvl.desc}
            </div>
            <div style={{
              fontFamily: fontFamilies.mono, fontSize: 16,
              color: (lvl as any).hl ? lvl.color : theme.colors.text,
              fontWeight: (lvl as any).hl ? 600 : 400,
              textAlign: "right", whiteSpace: "nowrap",
            }}>
              → {lvl.action}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
