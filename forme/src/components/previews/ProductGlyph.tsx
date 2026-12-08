import { productColors, type ProductId } from "@/lib/site-config";

const FLOW_PATH = "M12 72C44 72 40 34 84 42S128 72 150 26";

/** Small animated mark for each product, drawn in the product's own colour. */
export function ProductGlyph({ id, className }: { id: ProductId; className?: string }) {
  const c = productColors[id];
  return (
    <svg viewBox="0 0 160 96" className={className} aria-hidden="true" focusable="false">
      {id === "automatehq" ? (
        <g>
          <g fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round">
            <path d="M46 48C60 48 56 26 70 26" className="flow" />
            <path d="M46 48C60 48 56 70 70 70" className="flow" />
            <path d="M106 26C120 26 114 48 124 48" className="flow" />
            <path d="M106 70C120 70 114 48 124 48" className="flow" />
          </g>
          {[
            [10, 36],
            [70, 14],
            [70, 58],
            [124, 36],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="36" height="24" rx="7" fill={c} fillOpacity="0.16" stroke={c} strokeOpacity="0.9" strokeWidth="1.4" />
          ))}
        </g>
      ) : null}
      {id === "marketloop" ? (
        <g>
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => {
              const lit = col === 1 && row === 0;
              return (
                <rect
                  key={`${col}-${row}`}
                  x={14 + col * 46}
                  y={14 + row * 38}
                  width="40"
                  height="32"
                  rx="8"
                  fill={c}
                  fillOpacity={lit ? 1 : 0.14}
                  stroke={c}
                  strokeOpacity={lit ? 0 : 0.75}
                  strokeWidth="1.4"
                  className={lit ? "pulse" : undefined}
                />
              );
            }),
          )}
          <path d="M14 88H146" stroke={c} strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ) : null}
      {id === "routex" ? (
        <g>
          <path d={FLOW_PATH} fill="none" stroke={c} strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
          <path d={FLOW_PATH} fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" className="flow" />
          <circle cx="12" cy="72" r="5" fill="#000" stroke={c} strokeWidth="1.6" />
          <circle cx="150" cy="26" r="5" fill={c} />
          <g className="rm-hide">
            <circle r="4.5" fill={c}>
              <animateMotion dur="6s" repeatCount="indefinite" path={FLOW_PATH} />
            </circle>
          </g>
        </g>
      ) : null}
    </svg>
  );
}
