import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { SplitText } from "./SplitText";

export function SectionHeading({
  title,
  lead,
  className,
  titleClassName,
}: {
  title: string;
  lead?: string;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={className}>
      <SplitText
        as="h2"
        text={title}
        className={cn("display text-[clamp(2.5rem,5.4vw,5.25rem)]", titleClassName)}
      />
      {lead ? (
        <p
          data-reveal="fade"
          style={{ "--d": "250ms" } as CSSProperties}
          className="mt-6 max-w-[52ch] text-lg text-muted"
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
