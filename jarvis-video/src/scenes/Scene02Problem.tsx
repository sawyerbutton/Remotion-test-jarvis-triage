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
import { StatCard } from "../components/StatCard";
import {
  fadeSlideUp,
  fadeIn,
  fadeOut,
  countUpValue,
  slideInLeft,
} from "../utils/animations";
import { theme } from "../utils/theme";
import { fontFamilies } from "../utils/fonts";
import { Icon } from "../components/Icon";

export const Scene02Problem: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background variant="cold" />
      <ParticleField density={25} speed={0.5} color="#ef4444" maxSize={2} />
      <Vignette intensity={0.45} />

      <Sequence from={15} durationInFrames={45} premountFor={10}>
        <SegmentWithFadeOut endFade={25}>
          <AbsoluteFill
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SectionHeader
              label="THE PROBLEM"
              title="AI 的输出悖论"
              subtitle="AI越强大，越依赖屏幕交互"
            />
          </AbsoluteFill>
        </SegmentWithFadeOut>
      </Sequence>

      <Sequence from={50} durationInFrames={257} premountFor={10}>
        <SegmentWithFadeOut endFade={237}>
          <AbsoluteFill
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
              padding: "0 140px",
            }}
          >
            <StatCard icon={<Icon name="robot" size={48} color="#6366f1" />} value="$73.7亿" label="AI编程助手市场规模" source="2025" index={0} />
            <StatCard icon={<Icon name="laptop" size={48} color="#06b6d4" />} value="46%" label="GitHub Copilot 生成的代码占比" source="GitHub" index={1} />
            <StatCard icon={<Icon name="clock" size={48} color="#8b5cf6" />} value="30-40%" label="开发者每天不在屏幕前的时间" source="碎片时间" index={2} />
          </AbsoluteFill>
        </SegmentWithFadeOut>
      </Sequence>

      <Sequence from={297} durationInFrames={207} premountFor={10}>
        <SegmentWithFadeOut endFade={187}>
          <ComparisonTable />
        </SegmentWithFadeOut>
      </Sequence>

      <Sequence from={494} durationInFrames={263} premountFor={10}>
        <HardwareReady />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Wrapper that fades out children near the end of a segment */
const SegmentWithFadeOut: React.FC<{
  children: React.ReactNode;
  endFade: number;
  duration?: number;
}> = ({ children, endFade, duration = 18 }) => {
  const frame = useCurrentFrame();
  const opacity = frame > endFade ? fadeOut(frame, endFade, duration) : 1;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const ComparisonTable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const columns = ["场景", "屏幕交互", "语音+AR"];
  const rows = [
    ["审批代码方案", "20分钟阅读", "2分钟语音"],
    ["查看CI结果", "打开浏览器→找PR→查看", '"构建通过，0失败"'],
    ["回应技术选型", "切窗口→理解→回复", "听取→一句话回复"],
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 180px",
      }}
    >
      <div
        style={{
          ...fadeSlideUp(frame, fps, 0),
          fontFamily: fontFamilies.title,
          fontSize: 40,
          fontWeight: 700,
          color: theme.colors.text,
          marginBottom: 36,
        }}
      >
        信息压缩层的缺失
      </div>

      <div
        style={{
          width: "100%",
          borderRadius: 20,
          overflow: "hidden",
          border: `1px solid ${theme.colors.surfaceLight}`,
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            opacity: fadeIn(frame, 8),
            background: `linear-gradient(90deg, ${theme.colors.surface}, ${theme.colors.surfaceLight}44)`,
          }}
        >
          {columns.map((col, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "20px 28px",
                fontFamily: fontFamilies.title,
                fontSize: 20,
                fontWeight: 700,
                color: i === 2 ? theme.colors.success : theme.colors.text,
                textAlign: "center",
              }}
            >
              {col}
            </div>
          ))}
        </div>

        {rows.map((row, rowIdx) => {
          const rowDelay = 18 + rowIdx * 25;
          const rowAnim = slideInLeft(frame, fps, rowDelay);
          return (
            <div
              key={rowIdx}
              style={{
                ...rowAnim,
                display: "flex",
                borderTop: `1px solid ${theme.colors.surfaceLight}`,
                background: rowIdx % 2 === 0 ? "transparent" : `${theme.colors.surface}33`,
              }}
            >
              {row.map((cell, cellIdx) => (
                <div
                  key={cellIdx}
                  style={{
                    flex: 1,
                    padding: "18px 28px",
                    fontFamily: fontFamilies.body,
                    fontSize: 22,
                    color:
                      cellIdx === 2
                        ? theme.colors.success
                        : cellIdx === 1
                          ? "#ef4444"
                          : theme.colors.text,
                    textAlign: "center",
                    fontWeight: cellIdx === 2 ? 600 : 400,
                  }}
                >
                  {cellIdx === 1 && "✗ "}{cellIdx === 2 && "✓ "}{cell}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const HardwareReady: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { value: "$45.9亿", label: "AI智能眼镜市场 (2035)" },
    { value: "+110%", label: "AR眼镜出货量同比增长" },
  ];

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 36,
        padding: "0 240px",
      }}
    >
      <div
        style={{
          ...fadeSlideUp(frame, fps, 0),
          fontFamily: fontFamilies.title,
          fontSize: 52,
          fontWeight: 700,
          color: theme.colors.text,
          letterSpacing: "-0.01em",
        }}
      >
        硬件已就绪，软件在等待
      </div>

      <div style={{ display: "flex", gap: 80 }}>
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{
              ...fadeSlideUp(frame, fps, 15 + i * 18),
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: fontFamilies.title,
                fontSize: 72,
                fontWeight: 700,
                background: theme.gradients.primary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                lineHeight: 1.2,
              }}
            >
              {countUpValue(frame, fps, stat.value, 20 + i * 18, 50)}
            </div>
            <div
              style={{
                fontFamily: fontFamilies.body,
                fontSize: 22,
                color: theme.colors.muted,
                marginTop: 8,
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Punchline */}
      <div
        style={{
          ...fadeSlideUp(frame, fps, 55),
          fontFamily: fontFamilies.title,
          fontSize: 32,
          fontWeight: 600,
          color: theme.colors.warning,
          textAlign: "center",
          padding: "16px 40px",
          background: `${theme.colors.warning}0a`,
          borderRadius: 12,
          border: `1px solid ${theme.colors.warning}22`,
        }}
      >
        能在 AR 上运行的 AI决策交互 软件，几乎不存在
      </div>

      {/* Red flash for punchline emphasis */}
      <AbsoluteFill style={{
        background: '#ef4444',
        opacity: interpolate(frame, [50, 58, 66], [0, 0.08, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        pointerEvents: 'none',
      }} />
    </AbsoluteFill>
  );
};
