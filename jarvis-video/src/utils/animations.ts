import { interpolate, spring, Easing } from "remotion";

/**
 * Fade in + slide up from below.
 */
export function fadeSlideUp(
  frame: number,
  fps: number,
  delay = 0,
  distance = 40
) {
  const f = Math.max(0, frame - delay);
  const opacity = interpolate(f, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(f, [0, 20], [distance, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return { opacity, transform: `translateY(${translateY}px)` };
}

/**
 * Count up from 0 to target number.
 */
export function countUp(
  frame: number,
  fps: number,
  target: number,
  delay = 0,
  duration = 45
) {
  const f = Math.max(0, frame - delay);
  const progress = interpolate(f, [0, duration], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  return Math.round(target * progress);
}

/**
 * Parse a value string like "$73.7亿" or "46%" and animate the number portion.
 */
export function countUpValue(
  frame: number,
  fps: number,
  valueStr: string,
  delay = 0,
  duration = 45
): string {
  const match = valueStr.match(/([^0-9.]*)([0-9.]+)(.*)/);
  if (!match) return valueStr;

  const [, prefix, numStr, suffix] = match;
  const target = parseFloat(numStr);
  const current = countUp(frame, fps, target * 100, delay, duration) / 100;

  // Preserve decimal places from original
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return `${prefix}${current.toFixed(decimals)}${suffix}`;
}

/**
 * Typewriter text reveal — shows characters one at a time.
 */
export function typewriterText(
  frame: number,
  fps: number,
  text: string,
  delay = 0,
  speed = 3 // frames per character
): string {
  const f = Math.max(0, frame - delay);
  const charsToShow = Math.floor(f / speed);
  return text.slice(0, Math.min(charsToShow, text.length));
}

/**
 * Spring-based scale animation for entrance.
 */
export function scaleSpring(
  frame: number,
  fps: number,
  delay = 0,
  config?: { damping?: number; stiffness?: number; mass?: number }
) {
  const scale = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      mass: config?.mass ?? 1,
      damping: config?.damping ?? 10,
      stiffness: config?.stiffness ?? 100,
    },
  });
  return { transform: `scale(${scale})`, opacity: Math.min(1, scale) };
}

/**
 * Calculate stagger delay for item at given index.
 */
export function staggerDelay(index: number, delayPerItem = 15): number {
  return index * delayPerItem;
}

/**
 * Fade in only.
 */
export function fadeIn(frame: number, delay = 0, duration = 20) {
  const f = Math.max(0, frame - delay);
  return interpolate(f, [0, duration], [0, 1], {
    extrapolateRight: "clamp",
  });
}

/**
 * Fade out.
 */
export function fadeOut(
  frame: number,
  startFrame: number,
  duration = 20
): number {
  return interpolate(frame, [startFrame, startFrame + duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/**
 * Slide in from left.
 */
export function slideInLeft(
  frame: number,
  fps: number,
  delay = 0,
  distance = 60
) {
  const f = Math.max(0, frame - delay);
  const opacity = interpolate(f, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const translateX = interpolate(f, [0, 25], [-distance, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return { opacity, transform: `translateX(${translateX}px)` };
}

/**
 * Horizontal bar grow animation (for triage levels etc).
 */
export function barGrow(
  frame: number,
  delay = 0,
  duration = 30,
  targetWidth = 100
) {
  const f = Math.max(0, frame - delay);
  return interpolate(f, [0, duration], [0, targetWidth], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
}

/**
 * SVG dash offset animation for line drawing effect.
 */
export function dashDraw(
  frame: number,
  delay = 0,
  duration = 30,
  totalLength = 300
) {
  const f = Math.max(0, frame - delay);
  const offset = interpolate(f, [0, duration], [totalLength, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return {
    strokeDasharray: totalLength,
    strokeDashoffset: offset,
  };
}

/**
 * Glow pulse animation (for CTA breathing effect).
 */
export function glowPulse(frame: number, fps: number) {
  const cycle = Math.sin((frame / fps) * Math.PI * 2 * 0.5);
  const intensity = interpolate(cycle, [-1, 1], [0.3, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  return intensity;
}
