# Claude Code Prompt — Jarvis Mode BP 视频

请你帮我基于 `video-content.json` 生成一个完整的 Remotion 视频项目。

## 项目设置

1. 确保项目使用 `npx create-video@latest`，选择 Blank template + TailwindCSS + Skills
2. 安装 Remotion Agent Skills: `npx skills add remotion-dev/skills`
3. 分辨率 1920x1080，30fps，总时长 5400 帧（180秒）

## 设计要求

### 整体风格
- **深色科技风**：背景 `#0a0a0f`，渐变到 `#1a1a2e`
- **主色调**：蓝紫渐变 `#6366f1 → #8b5cf6`，强调色 `#06b6d4`（青色）
- **字体**：标题用 Inter Bold，正文 Inter，代码用 JetBrains Mono，中文用 Noto Sans SC
- **整体感觉**：类似 Stripe / Linear 的科技感，干净利落，不花哨

### 动画风格
- 文字入场：从下方滑入 + 淡入（`interpolate` + `spring`）
- 数字统计：数字从0跳动到目标值（count-up animation）
- 卡片组件：弹簧缩放入场（`spring` with damping）
- 图表/流程图：逐步绘制（progressive draw）
- 场景过渡：淡入淡出为主，偶尔使用滑动
- **避免**：过度复杂的粒子效果、3D变换、太多同时运动的元素

### 组件结构

请为每个 scene 创建独立的组件文件：

```
src/
├── Root.tsx                    # 主入口，注册 Composition
├── Video.tsx                   # 主视频组件，串联所有 scene
├── scenes/
│   ├── Scene01Hook.tsx         # 开场：场景叙事
│   ├── Scene02Problem.tsx      # 痛点
│   ├── Scene03Solution.tsx     # 解决方案
│   ├── Scene04HowItWorks.tsx   # 产品演示
│   ├── Scene05Ecosystem.tsx    # 生态位
│   ├── Scene06Market.tsx       # 市场机会
│   ├── Scene07Roadmap.tsx      # 路线图
│   ├── Scene08BusinessModel.tsx # 商业模式
│   ├── Scene09Competition.tsx  # 竞争分析
│   └── Scene10Vision.tsx       # 愿景+CTA
├── components/
│   ├── SectionHeader.tsx       # 通用章节标题（带 label + title + subtitle）
│   ├── StatCard.tsx            # 统计数字卡片（带 count-up 动画）
│   ├── ComparisonTable.tsx     # 对比表格
│   ├── FlowDiagram.tsx         # 流程图
│   ├── TriageLevels.tsx        # 五级分诊可视化
│   ├── Timeline.tsx            # 路线图时间线
│   ├── PricingTiers.tsx        # 定价层级
│   ├── VennDiagram.tsx         # 维恩图（三圈交汇）
│   ├── TerminalSimulation.tsx  # 终端模拟（打字效果）
│   ├── ARHudMockup.tsx         # AR HUD 模拟界面
│   └── QuoteCard.tsx           # 引用卡片
├── utils/
│   ├── animations.ts           # 通用动画函数
│   └── theme.ts                # 主题常量
└── data/
    └── video-content.json      # 内容数据
```

## 关键场景实现指引

### Scene 01 (Hook) - 最重要的场景
- 开场先显示大字 "早上 8:15"（打字机效果）
- 然后展示一个模拟终端窗口，逐行打出 Claude Code 的输出
- 接着展示 AR HUD mockup（半透明黑底 + 发光边框 + 等宽字体），模拟 AR 眼镜视角
- 最后 "这就是 Jarvis Mode" 用弹簧缩放效果

### Scene 03 (Solution) - 核心架构图
- 流程图需要逐步绘制：先显示顶部节点，然后连接线动画延伸，再显示下方节点
- 五级分诊用水平条形图，从 Level 0 到 Level 4 依次展开，Level 4 高亮闪烁

### Scene 06 (Market) - 数据可视化
- 三圆维恩图：三个圆从三个方向缩放进入，重叠区域高亮 "Jarvis Mode"
- 市场数字用 count-up 动画

### Scene 10 (Vision) - 收尾
- 三股力量从三个方向汇聚到中心
- 核心 quote 逐字显示
- 最终 CTA 带呼吸光效

## 读取数据

```tsx
// Video.tsx
import videoContent from './data/video-content.json';

export const Video: React.FC = () => {
  const { scenes, meta } = videoContent;
  
  return (
    <AbsoluteFill style={{ backgroundColor: meta.style.backgroundColor }}>
      {scenes.map((scene) => (
        <Sequence 
          key={scene.id} 
          from={scene.startFrame} 
          durationInFrames={scene.durationInFrames}
        >
          {/* 根据 scene.type 渲染对应组件 */}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
```

## 注意事项

1. 每个 scene 的 `startFrame` 和 `durationInFrames` 已在 JSON 中定义好
2. 每个 segment 的 `startFrame` 是相对于所在 scene 的帧数
3. 优先保证文字可读性 — 字号不要太小，停留时间足够
4. 场景之间的过渡要平滑
5. 先实现 Scene01 和 Scene03，验证效果后再继续其他场景
6. 使用 `npx remotion render` 时通过 `--props=./src/data/video-content.json` 传入数据

## 开始

请先实现 Scene01Hook（最重要的开场）和通用组件（SectionHeader, StatCard），然后逐步实现其他场景。每完成一个场景，暂停让我在 Remotion Studio 中预览确认。