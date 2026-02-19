import React, { useMemo } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { theme } from "../utils/theme";

interface ParticleFieldProps {
  density?: number;
  speed?: number;
  color?: string;
  maxSize?: number;
  connectLines?: boolean;
}

const pseudoRandom = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

interface ParticleData {
  x: number;
  y: number;
  size: number;
  driftX: number;
  driftY: number;
  phaseOffset: number;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  density = 40,
  speed = 0.6,
  color = theme.colors.primary,
  maxSize = 2.5,
  connectLines = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particleCount = Math.min(density, 80);

  const particles = useMemo<ParticleData[]>(() => {
    const result: ParticleData[] = [];
    for (let i = 0; i < particleCount; i++) {
      result.push({
        x: pseudoRandom(i * 3 + 1) * width,
        y: pseudoRandom(i * 3 + 2) * height,
        size: 0.5 + pseudoRandom(i * 3 + 3) * (maxSize - 0.5),
        driftX: (pseudoRandom(i * 7 + 4) - 0.5) * 0.8,
        driftY: -0.2 - pseudoRandom(i * 7 + 5) * 0.5,
        phaseOffset: pseudoRandom(i * 7 + 6) * Math.PI * 2,
      });
    }
    return result;
  }, [particleCount, width, height, maxSize]);

  const computedPositions = particles.map((p, i) => {
    const t = frame * speed;

    const currentX =
      ((p.x + p.driftX * t + width) % width + width) % width;
    const currentY =
      ((p.y + p.driftY * t + height) % height + height) % height;

    const opacityOsc =
      0.3 + 0.2 * Math.sin(frame * 0.03 + p.phaseOffset);

    return { x: currentX, y: currentY, opacity: opacityOsc, index: i };
  });

  const distanceThreshold = 150;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.4 }}>
      {connectLines && (
        <svg
          width={width}
          height={height}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {computedPositions.map((a, i) =>
            computedPositions.slice(i + 1).map((b) => {
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist > distanceThreshold) return null;

              const lineOpacity = interpolate(
                dist,
                [0, distanceThreshold],
                [0.15, 0.05],
                { extrapolateRight: "clamp" }
              );

              return (
                <line
                  key={`${a.index}-${b.index}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={color}
                  strokeWidth={0.5}
                  opacity={lineOpacity}
                />
              );
            })
          )}
        </svg>
      )}

      {computedPositions.map((pos) => {
        const p = particles[pos.index];
        return (
          <div
            key={pos.index}
            style={{
              position: "absolute",
              left: pos.x - p.size,
              top: pos.y - p.size,
              width: p.size * 2,
              height: p.size * 2,
              borderRadius: "50%",
              backgroundColor: color,
              opacity: pos.opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
