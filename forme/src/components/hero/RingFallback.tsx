import { useId } from "react";
import { ringArcPaths } from "@/lib/brand-geometry.mjs";
import { cn } from "@/lib/cn";
import { productColors } from "@/lib/site-config";

const ARCS = ringArcPaths(100, 100, 66, 22);
const COLORS = [productColors.automatehq, productColors.marketloop, productColors.routex];

/**
 * The FORME ring as a flat, glowing SVG, one arc in each product colour. It is shown while the 3D scene
 * loads, behind page headings, and permanently where WebGL is unavailable or the device is weak.
 */
export function RingFallback({ animated = true, className }: { animated?: boolean; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 200 200" className={cn("h-full w-full", className)} aria-hidden="true" focusable="false">
      <defs>
        {COLORS.map((c, i) => (
          <linearGradient key={c} id={`rf-${i}-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={c} stopOpacity="1" />
            <stop offset="1" stopColor={c} stopOpacity="0.55" />
          </linearGradient>
        ))}
        <radialGradient id={`rf-glow-${uid}`}>
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill={`url(#rf-glow-${uid})`} />
      <g className={animated ? "spin-slow" : undefined} fill="none" strokeWidth="22">
        {ARCS.map((d, i) => (
          <path
            key={d}
            d={d}
            stroke={`url(#rf-${i}-${uid})`}
            style={{ filter: `drop-shadow(0 0 10px ${COLORS[i]}99)` }}
          />
        ))}
      </g>
      <g fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="0.5">
        <circle cx="100" cy="100" r="78" />
        <circle cx="100" cy="100" r="54" />
      </g>
    </svg>
  );
}
