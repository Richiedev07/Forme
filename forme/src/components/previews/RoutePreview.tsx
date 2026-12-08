import { productColors } from "@/lib/site-config";
import { GlassWindow } from "./GlassWindow";

const C = productColors.routex;

const ROUTE = "M70 280C170 280 160 190 262 196S390 276 452 196S540 110 576 80";
const stops: [number, number][] = [
  [70, 280],
  [262, 196],
  [452, 196],
  [576, 80],
];
const steps = [
  { label: "Picked up", done: true },
  { label: "In transit", done: true, current: true },
  { label: "Delivered", done: false },
];

export function RoutePreview({ className }: { className?: string }) {
  return (
    <GlassWindow
      title="Live delivery map"
      description="Illustration of the RouteX delivery map: a planned route with four stops, a vehicle moving along it, and a shipment that is picked up and in transit."
      className={className}
    >
      <div className="relative">
        <svg viewBox="0 0 640 360" className="block w-full" aria-hidden="true" focusable="false">
          <g stroke="rgb(255 255 255 / 0.07)" strokeWidth="1">
            {Array.from({ length: 15 }, (_, i) => (
              <path key={`v${i}`} d={`M${i * 46 + 6} 0V360`} />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <path key={`h${i}`} d={`M0 ${i * 46 + 10}H640`} />
            ))}
          </g>
          <g fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="9" strokeLinecap="round">
            <path d="M0 120C120 110 200 150 300 130S520 60 640 110" />
            <path d="M120 360C140 280 130 200 190 140S250 40 240 0" />
            <path d="M380 360C390 300 450 280 500 250S600 230 640 250" />
          </g>
          <path d={ROUTE} fill="none" stroke="rgb(255 255 255 / 0.2)" strokeWidth="2" strokeLinecap="round" />
          <path
            d={ROUTE}
            fill="none"
            stroke={C}
            strokeWidth="2.5"
            strokeLinecap="round"
            className="flow"
          />
          {stops.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="11" fill="#000" stroke={C} strokeWidth="1.5" />
              <circle cx={x} cy={y} r="4" fill={C} />
            </g>
          ))}
          {/* Moving vehicle. Reduced-motion visitors get a still marker instead. */}
          <g className="rm-hide">
            <circle r="16" fill={C} fillOpacity="0.25">
              <animateMotion dur="11s" repeatCount="indefinite" path={ROUTE} />
            </circle>
            <circle r="7" fill={C}>
              <animateMotion dur="11s" repeatCount="indefinite" path={ROUTE} />
            </circle>
          </g>
          <g className="rm-only">
            <circle cx="452" cy="196" r="16" className="fill-white/15" />
            <circle cx="452" cy="196" r="7" fill={C} />
          </g>
        </svg>
        <div className="glass glass-blur absolute top-4 left-4 w-[13.5rem] rounded-2xl p-4">
          <p className="text-sm font-medium">Shipment</p>
          <ol className="mt-3 flex flex-col gap-2.5">
            {steps.map((s) => (
              <li key={s.label} className="flex items-center gap-3 text-xs">
                <span
                  className={
                    s.done
                      ? "h-2 w-2 rounded-full" + (s.current ? " pulse" : "")
                      : "h-2 w-2 rounded-full border border-white/40"
                  }
                  style={s.done ? { backgroundColor: C } : undefined}
                />
                <span className={s.done ? "text-white" : "text-white/45"}>{s.label}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="glass glass-blur absolute right-4 bottom-4 flex items-center gap-3 rounded-2xl px-4 py-3">
          <div className="h-8 w-8 rounded-full bg-white/25" />
          <div className="flex flex-col gap-1.5">
            <div className="h-2 w-20 rounded bg-white/40" />
            <div className="h-2 w-12 rounded bg-white/20" />
          </div>
          <span className="ml-2 text-xs text-white/60">Driver assigned</span>
        </div>
      </div>
    </GlassWindow>
  );
}
