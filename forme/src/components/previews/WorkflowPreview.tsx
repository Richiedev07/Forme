import { productColors } from "@/lib/site-config";
import { GlassWindow } from "./GlassWindow";

const C = productColors.automatehq;

const nodes = [
  { x: 24, y: 138, tag: "Trigger", label: "New order" },
  { x: 238, y: 138, tag: "Condition", label: "First-time buyer?" },
  { x: 452, y: 34, tag: "Action", label: "Send welcome email" },
  { x: 452, y: 242, tag: "Action", label: "Notify the team" },
];

const edges = ["M188 170H238", "M402 170C432 170 422 66 452 66", "M402 170C432 170 422 274 452 274"];

const stages = ["Draft", "Test run", "Active", "Paused"];

export function WorkflowPreview({ className }: { className?: string }) {
  return (
    <GlassWindow
      title="Workflow editor"
      description="Illustration of the AutomateHQ workflow editor. A new order triggers a check for first-time buyers, which either sends a welcome email or notifies the team."
      className={className}
    >
      <svg viewBox="0 0 640 340" className="block w-full" aria-hidden="true" focusable="false">
        <g fill="none" strokeLinecap="round">
          {edges.map((d) => (
            <g key={d}>
              <path d={d} stroke="rgb(255 255 255 / 0.16)" strokeWidth="1.5" />
              <path d={d} stroke={C} strokeWidth="2" className="flow" />
            </g>
          ))}
        </g>
        <g className="fill-white/60 text-[11px]">
          <text x="426" y="116" textAnchor="middle">
            Yes
          </text>
          <text x="426" y="232" textAnchor="middle">
            No
          </text>
        </g>
        {nodes.map((n) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y={n.y}
              width="164"
              height="64"
              rx="16"
              fill={C} fillOpacity="0.12" stroke={C} strokeOpacity="0.6"
            />
            <text x={n.x + 16} y={n.y + 25} className="text-[11px]" fill={C}>
              {n.tag}
            </text>
            <text x={n.x + 16} y={n.y + 46} className="fill-white text-[14px] font-medium">
              {n.label}
            </text>
          </g>
        ))}
        {[188, 238, 402].map((cx) => (
          <circle key={cx} cx={cx} cy="170" r="4" fill="#000" stroke={C} strokeWidth="1.5" />
        ))}
        {[452].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="66" r="4" fill="#000" stroke={C} strokeWidth="1.5" />
            <circle cx={cx} cy="274" r="4" fill="#000" stroke={C} strokeWidth="1.5" />
          </g>
        ))}
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
        <div className="flex gap-1 rounded-full border border-white/10 p-1 text-xs">
          {stages.map((s) => (
            <span
              key={s}
              className={s === "Active" ? "rounded-full px-3 py-1 font-medium text-white" : "px-3 py-1 text-white/60"}
              style={s === "Active" ? { backgroundColor: C } : undefined}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex gap-2 text-xs text-white/55">
          <span className="rounded-full border border-white/10 px-3 py-1">Succeeded</span>
          <span className="rounded-full border border-white/10 px-3 py-1">Succeeded</span>
          <span className="rounded-full border border-white/25 px-3 py-1 text-white/85">Needs attention</span>
        </div>
      </div>
    </GlassWindow>
  );
}
