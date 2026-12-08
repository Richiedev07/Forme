import { useId } from "react";
import { productColors } from "@/lib/site-config";
import { GlassWindow } from "./GlassWindow";

const GREEN = productColors.marketloop;
const ORANGE = productColors.routex;
const VIOLET = productColors.automatehq;

const kpis = [
  { label: "Revenue", color: GREEN, d: "M0 24L15 20L30 22L45 12L60 15L80 6L100 9" },
  { label: "Orders", color: GREEN, d: "M0 20L18 22L34 14L52 17L70 8L100 11" },
  { label: "Active shipments", color: ORANGE, d: "M0 14L20 18L38 10L58 20L78 12L100 16" },
  { label: "Automations", color: VIOLET, d: "M0 22L16 16L36 18L56 9L76 13L100 5" },
];

const rows = ["Paid", "In transit", "Completed"];

export function DashboardPreview({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <GlassWindow
      title="Business overview"
      description="Illustration of the FORME dashboard layout: summary tiles for revenue, orders, active shipments and automations, a revenue chart, a revenue-by-product ring and a recent activity table. The illustration contains no real figures."
      className={className}
    >
      <div className="flex flex-col gap-4 p-5">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <p className="text-xs text-white/55">{k.label}</p>
              <div className="mt-3 h-5 w-14 rounded bg-white/75" />
              <svg viewBox="0 0 100 30" className="mt-3 h-6 w-full" aria-hidden="true">
                <path d={k.d} fill="none" stroke={k.color} strokeWidth="2" />
              </svg>
            </div>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-[1.7fr_1fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs text-white/55">Revenue</p>
            <svg viewBox="0 0 400 150" className="mt-3 block w-full" aria-hidden="true">
              <defs>
                <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={GREEN} stopOpacity="0.4" />
                  <stop offset="1" stopColor={GREEN} stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="rgb(255 255 255 / 0.08)">
                <path d="M0 37H400" />
                <path d="M0 75H400" />
                <path d="M0 113H400" />
              </g>
              <path
                d="M0 120C40 112 60 86 100 90S160 122 200 84S260 38 300 50S360 28 400 14V150H0Z"
                fill={`url(#area-${uid})`}
              />
              <path
                d="M0 120C40 112 60 86 100 90S160 122 200 84S260 38 300 50S360 28 400 14"
                fill="none"
                stroke={GREEN}
                strokeWidth="2.2"
              />
            </svg>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0 -rotate-90" aria-hidden="true">
              <g fill="none" strokeWidth="12">
                <circle cx="50" cy="50" r="36" stroke={GREEN} strokeDasharray="97.8 128.4" />
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  stroke={ORANGE}
                  strokeDasharray="70.6 155.6"
                  strokeDashoffset="-101.8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  stroke={VIOLET}
                  strokeDasharray="45.8 180.4"
                  strokeDashoffset="-176.4"
                />
              </g>
            </svg>
            <p className="text-xs text-white/55">Revenue by product</p>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10">
          {rows.map((r, i) => (
            <div
              key={r}
              className={`flex items-center gap-4 px-4 py-3 ${i > 0 ? "border-t border-white/10" : ""}`}
            >
              <span className="h-2 w-2 rounded-full bg-white/60" />
              <div className="h-2 w-2/5 rounded bg-white/25" />
              <div className="h-2 w-1/5 rounded bg-white/12" />
              <span className="ml-auto text-xs text-white/60">{r}</span>
            </div>
          ))}
        </div>
      </div>
    </GlassWindow>
  );
}
