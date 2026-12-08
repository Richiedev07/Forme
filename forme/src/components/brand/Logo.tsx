import { useId } from "react";
import { ICON, WORDMARK } from "@/lib/brand-geometry.mjs";

type LogoProps = {
  variant?: "wordmark" | "icon" | "stacked";
  className?: string;
  title?: string;
};

/**
 * The FORME logo as inline SVG. It takes its colour from the surrounding text colour
 * (currentColor), so one component serves light, dark and monochrome backgrounds.
 */
export function Logo({ variant = "wordmark", className, title = "FORME" }: LogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const clipId = `forme-clip-${uid}`;
  const c = WORDMARK.clip;

  const wordmark = (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect x={c.x} y={c.y} width={c.width} height={c.height} />
        </clipPath>
      </defs>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={WORDMARK.stroke}
        strokeLinejoin="miter"
        strokeMiterlimit={10}
        clipPath={`url(#${clipId})`}
      >
        <path d={WORDMARK.letters} />
        {WORDMARK.ring.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </>
  );

  const icon = (
    <g fill="none" stroke="currentColor" strokeWidth={ICON.stroke}>
      {ICON.arcs.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  );

  if (variant === "icon") {
    return (
      <svg viewBox={`0 0 ${ICON.box} ${ICON.box}`} className={className} role="img" aria-label={title}>
        <title>{title}</title>
        {icon}
      </svg>
    );
  }

  if (variant === "stacked") {
    const w = WORDMARK.width;
    const h = ICON.box + 20 + WORDMARK.height;
    return (
      <svg viewBox={`0 0 ${w} ${h}`} className={className} role="img" aria-label={title}>
        <title>{title}</title>
        <g transform={`translate(${(w - ICON.box) / 2} 0)`}>{icon}</g>
        <g transform={`translate(0 ${ICON.box + 20})`}>{wordmark}</g>
      </svg>
    );
  }

  return (
    <svg viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`} className={className} role="img" aria-label={title}>
      <title>{title}</title>
      {wordmark}
    </svg>
  );
}
