import type { CSSProperties } from "react";
import { productColors } from "@/lib/site-config";
import { GlassWindow } from "./GlassWindow";

const C = productColors.marketloop;

const tiles = [
  { stock: "In stock", dot: 1, shape: "rounded-full" },
  { stock: "Low stock", dot: 0.5, shape: "rounded-lg" },
  { stock: "In stock", dot: 1, shape: "rotate-45 rounded-md" },
  { stock: "Out of stock", dot: 0.25, shape: "rounded-[40%]" },
];

const orders = ["Paid", "Packed", "Shipped"];
const bars = [38, 52, 34, 68, 58, 84, 72];

export function CommercePreview({ className }: { className?: string }) {
  return (
    <GlassWindow
      title="Store overview"
      description="Illustration of the MarketLoop store overview: product tiles with stock status, a list of orders moving from paid to shipped, and a sales chart."
      className={className}
    >
      <div className="grid gap-4 p-5 sm:grid-cols-[1.35fr_1fr]">
        <div className="grid grid-cols-2 gap-3">
          {tiles.map((t, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <div className="grid aspect-[4/3] place-items-center rounded-xl bg-gradient-to-br from-white/25 to-white/[0.04]">
                <div className={`h-1/2 w-[38%] ${t.shape}`} style={{ backgroundColor: C }} />
              </div>
              <div className="mt-3 h-2 w-3/4 rounded bg-white/30" />
              <div className="mt-2 h-2 w-1/2 rounded bg-white/15" />
              <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: C, opacity: t.dot }} />
                {t.stock}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            {orders.map((o) => (
              <div
                key={o}
                className="flex items-center justify-between rounded-xl border border-white/10 px-3 py-3"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="h-2 w-20 rounded bg-white/30" />
                  <div className="h-2 w-12 rounded bg-white/15" />
                </div>
                <span className="text-xs text-white/70">{o}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-1 flex-col justify-end rounded-2xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex h-24 items-end gap-2">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="bar flex-1 rounded-t"
                  style={{ height: `${h}%`, animationDelay: `${i * 220}ms`, backgroundColor: C } as CSSProperties}
                />
              ))}
            </div>
            <p className="mt-3 text-xs text-white/50">Sales by day</p>
          </div>
        </div>
      </div>
    </GlassWindow>
  );
}
