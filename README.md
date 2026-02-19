# Jarvis Mode BP 视频 — Remotion 制作指南

## 一、调研结论

### 1.1 Remotion + Claude Code 工作流（2026 最佳实践）

**核心架构**：Remotion 是 React-based 的程序化视频框架，支持通过 JSON props 驱动视频内容。2026年1月 Remotion 发布了 Agent Skills，可以让 Claude Code 直接通过自然语言生成 Remotion 组件代码。

**推荐工作流**：
```
JSON 内容描述文件 → Claude Code + Remotion Agent Skills → React 组件 → MP4 视频
```

**关键发现**：
- Remotion 原生支持 `--props='./path/to/props.json'` 传入数据
- Claude Code 搭配 Remotion Skills 可以从 prompt 直接生成完整组件
- 简洁的动画效果（文字入场、数据可视化、简单图表）效果最好
- 复杂的多层叠加动画容易出 bug，应保持单场景简洁

### 1.2 科技类 BP 视频设计原则

**时长**：2-3 分钟（60-180秒），适合投资人快速浏览

**风格关键词**：
- 深色背景 + 亮色强调（科技感）
- 大字标题 + 极简信息密度
- 数据可视化动画（柱状图增长、数字跳动）
- 流程图/架构图逐步展开
- 干净的 slide 过渡（淡入淡出、滑入）

**叙事结构**（经典 BP 视频 10 幕结构）：
1. Hook（痛点场景）
2. Problem（问题定义）
3. Solution（解决方案）
4. How It Works（产品原理）
5. Architecture/Tech（技术架构）
6. Market（市场机会）
7. Roadmap（路线图）
8. Business Model（商业模式）
9. Competition（竞争分析）
10. Vision/CTA（愿景+行动号召）

### 1.3 Remotion 技术要点

| 概念 | 说明 |
|------|------|
| fps | 通常 30fps，1秒=30帧 |
| `useCurrentFrame()` | 获取当前帧数 |
| `interpolate()` | 将帧范围映射到动画值 |
| `spring()` | 物理弹簧动画 |
| `<Sequence>` | 时间偏移子组件 |
| `<Series>` | 串行排列场景 |
| inputProps | JSON 传入的数据驱动 |

## 二、给 Claude Code 的 Prompt 策略

将 JSON 交给 Claude Code 时，使用以下 prompt 模板：

```
我有一个 Remotion 项目，现在需要根据 video-content.json 文件生成一个科技风格的 BP 视频。

要求：
1. 读取 video-content.json 作为 inputProps
2. 深色背景（#0a0a0f）+ 蓝紫色渐变强调色
3. 每个 scene 是一个 <Sequence>，按 JSON 中的 startFrame 排列
4. 动画风格：文字淡入+上滑、数字跳动、图表从底部生长、架构图逐步展开
5. 使用 TailwindCSS 进行样式
6. 每个 scene 组件独立文件，方便调试
7. 分辨率 1920x1080，30fps
8. 总时长按 JSON 中 totalDurationInFrames 设定
```

## 三、输出文件说明

- `video-content.json` — 完整的视频内容描述，可直接作为 Remotion inputProps
- 交给 Claude Code 后，它会基于此 JSON 生成对应的 React 组件