import React from "react";

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

/**
 * SVG line-icon component — replaces emoji that doesn't render in headless Chromium.
 * Each icon is a colored circle background + white/colored stroke SVG inside.
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 52,
  color = "#6366f1",
}) => {
  const svgSize = size * 0.48;
  const entry = iconMap[name];

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: `${color}18`,
        border: `1.5px solid ${color}44`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {entry?.type === "svg" ? (
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {entry.element}
        </svg>
      ) : (
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: svgSize * 0.82,
            fontWeight: 700,
            color: color,
            lineHeight: 1,
          }}
        >
          {entry?.label ?? "?"}
        </span>
      )}
    </div>
  );
};

/* ── Icon Registry ──────────────────────────────────────── */

type IconEntry =
  | { type: "svg"; element: React.ReactNode }
  | { type: "text"; label: string };

const svg = (element: React.ReactNode): IconEntry => ({
  type: "svg",
  element,
});
const text = (label: string): IconEntry => ({ type: "text", label });

const iconMap: Record<string, IconEntry> = {
  /* ── People & Characters ─────────────────────────────── */
  robot: svg(
    <>
      <rect x="4" y="8" width="16" height="12" rx="2" />
      <path d="M9 13h.01M15 13h.01" />
      <path d="M12 2v6" />
      <circle cx="12" cy="2" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  person: svg(
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
    </>
  ),
  users: svg(
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
      <circle cx="19" cy="8" r="3" />
      <path d="M22 21v-1a3 3 0 0 0-2.5-3" />
    </>
  ),

  /* ── Devices & Hardware ──────────────────────────────── */
  glasses: svg(
    <>
      <circle cx="7" cy="12" r="3.5" />
      <circle cx="17" cy="12" r="3.5" />
      <path d="M10.5 12h3" />
      <path d="M3 9.5L1 8M21 9.5l2-1.5" />
    </>
  ),
  laptop: svg(
    <>
      <path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v11H4V5z" />
      <path d="M2 20h20" />
    </>
  ),
  screen: svg(
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  keyboard: svg(
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01" />
      <path d="M6 12h.01M10 12h.01M14 12h.01M18 12h.01" />
      <path d="M8 16h8" />
    </>
  ),

  /* ── Communication ───────────────────────────────────── */
  mic: svg(
    <>
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
      <path d="M12 18v4M8 22h8" />
    </>
  ),
  speaker: svg(
    <>
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5a10 10 0 0 1 0 14" />
    </>
  ),
  chat: svg(
    <>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </>
  ),
  chatVoice: svg(
    <>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 10h.01M12 10h.01M16 10h.01" />
    </>
  ),
  bell: svg(
    <>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </>
  ),

  /* ── Actions & Symbols ───────────────────────────────── */
  search: svg(
    <>
      <circle cx="10.5" cy="10.5" r="7.5" />
      <path d="M21 21l-5.2-5.2" />
    </>
  ),
  check: svg(
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12l3 3 5-6" />
    </>
  ),
  question: svg(
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9 9a3 3 0 0 1 6 0c0 2-3 3-3 3" />
      <circle cx="12" cy="17" r="0.5" fill="currentColor" stroke="none" />
    </>
  ),
  warning: svg(
    <>
      <path d="M12 3L2 21h20L12 3z" />
      <path d="M12 10v4" />
      <circle cx="12" cy="18" r="0.5" fill="currentColor" stroke="none" />
    </>
  ),
  zap: svg(
    <>
      <path d="M13 2L3 14h9l-1 10 10-12h-9l1-10z" />
    </>
  ),
  clock: svg(
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),

  /* ── Business & Growth ───────────────────────────────── */
  rocket: svg(
    <>
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </>
  ),
  chartUp: svg(
    <>
      <path d="M3 20l5-8 4 4 9-14" />
      <path d="M17 2h4v4" />
    </>
  ),
  seedling: svg(
    <>
      <path d="M12 22V12" />
      <path d="M5 8c0-3 3-6 7-6 0 4-2 6-7 6z" />
      <path d="M19 14c0-3-3-6-7-6 0 4 2 6 7 6z" />
    </>
  ),

  /* ── Tech & Tools ────────────────────────────────────── */
  wrench: svg(
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4M12 19v4" />
      <path d="M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83" />
      <path d="M1 12h4M19 12h4" />
      <path d="M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </>
  ),
  link: svg(
    <>
      <path d="M15 7h3a5 5 0 0 1 0 10h-3" />
      <path d="M9 17H6a5 5 0 0 1 0-10h3" />
      <path d="M8 12h8" />
    </>
  ),
  refresh: svg(
    <>
      <path d="M1 4v6h6" />
      <path d="M23 20v-6h-6" />
      <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10" />
      <path d="M3.51 15A9 9 0 0 0 18.36 18.36L23 14" />
    </>
  ),
  book: svg(
    <>
      <path d="M2 4h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </>
  ),

  /* ── Abstract / Concepts ─────────────────────────────── */
  globe: svg(
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
    </>
  ),
  building: svg(
    <>
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <path d="M9 21V12h6v9" />
      <path d="M7 7h.01M12 7h.01M17 7h.01" />
      <path d="M7 11h.01M17 11h.01" />
    </>
  ),
  brain: text("AI"),
  flag: svg(
    <>
      <path d="M4 22V2" />
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1" />
    </>
  ),
  clipboard: svg(
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M9 2v3h6V2" />
      <path d="M9 12h6M9 16h4" />
    </>
  ),
};
