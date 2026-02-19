export const theme = {
  colors: {
    background: "#0a0a0f",
    backgroundAlt: "#1a1a2e",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#06b6d4",
    success: "#22c55e",
    warning: "#f59e0b",
    text: "#f1f5f9",
    muted: "#64748b",
    surface: "#1e1e2e",
    surfaceLight: "#2a2a3e",
  },
  gradients: {
    primary: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    background: "linear-gradient(180deg, #0a0a0f 0%, #1a1a2e 100%)",
    accent: "linear-gradient(135deg, #06b6d4, #6366f1)",
    warm: "linear-gradient(135deg, #f59e0b, #ef4444)",
  },
  fonts: {
    title: "Inter, sans-serif",
    body: "Inter, sans-serif",
    mono: "JetBrains Mono, monospace",
    chinese: "Noto Sans SC, sans-serif",
  },
  fontSizes: {
    xs: 14,
    sm: 18,
    md: 24,
    lg: 36,
    xl: 48,
    "2xl": 64,
    "3xl": 80,
    "4xl": 120,
  },
} as const;

export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  totalFrames: 8461,
  totalSeconds: 282,
} as const;
