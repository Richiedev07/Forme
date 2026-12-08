import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "glass" | "ghost";

const variants: Record<Variant, string> = {
  solid: "bg-fg text-bg hover:opacity-85",
  glass: "glass glass-blur text-fg hover:brightness-125",
  ghost: "text-fg/75 hover:text-fg",
};

export function ButtonLink({
  variant = "solid",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      {...props}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium tracking-tight whitespace-nowrap transition duration-300",
        variants[variant],
        className,
      )}
    />
  );
}
