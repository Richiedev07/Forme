import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Frame for the product interface previews. The preview is an illustration, so it is
 * exposed to screen readers as one image with a plain-language description.
 */
export function GlassWindow({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-spot
      role="img"
      aria-label={description}
      className={cn("glass overflow-hidden rounded-[1.75rem] text-white", className)}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-[13px]">
        <span className="text-white/75">{title}</span>
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/55">
          Interface preview
        </span>
      </div>
      {children}
    </div>
  );
}
