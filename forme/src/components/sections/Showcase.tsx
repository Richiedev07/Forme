"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CommercePreview } from "@/components/previews/CommercePreview";
import { RoutePreview } from "@/components/previews/RoutePreview";
import { WorkflowPreview } from "@/components/previews/WorkflowPreview";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { productColors, products } from "@/lib/site-config";

const previews = [WorkflowPreview, CommercePreview, RoutePreview];

/**
 * Wide screens: the interface stays in view while you scroll through the three products,
 * and swaps to match the text. Narrow screens: each product shows its own preview inline.
 * Scrolling is never hijacked; this is plain sticky positioning.
 */
export function Showcase() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section data-theme="dark" className="section bg-bg text-fg">
      <Container>
        <SectionHeading
          title="Three products. One workspace."
          lead="Switch between automation, commerce and logistics without leaving your account or losing your place."
        />
        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            {products.map((p, i) => {
              const Preview = previews[i];
              return (
                <article
                  key={p.id}
                  data-step={i}
                  ref={(el) => {
                    steps.current[i] = el;
                  }}
                  className="flex flex-col justify-center py-14 lg:min-h-[85svh]"
                >
                  <h3 className="display text-5xl sm:text-6xl">{p.name}</h3>
                  <p className="mt-3 flex items-center gap-2 text-muted">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: productColors[p.id] }} />
                    {p.category}
                  </p>
                  <p className="display mt-8 text-3xl text-white/90">{p.tagline}</p>
                  <p className="mt-4 max-w-[46ch] text-lg text-muted">{p.summary}</p>
                  <ul className="mt-8 flex max-w-[46ch] flex-col border-t border-line text-[15px] text-white/80">
                    {p.highlights.map((h) => (
                      <li key={h} className="border-b border-line py-3">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={p.href}
                    className="mt-8 self-start text-[15px] font-medium underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
                  >
                    See {p.name} in detail
                  </Link>
                  <div className="mt-10 lg:hidden">
                    <Preview />
                  </div>
                </article>
              );
            })}
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-[16vh] grid">
              {products.map((p, i) => {
                const Preview = previews[i];
                const on = active === i;
                return (
                  <div
                    key={p.id}
                    aria-hidden={!on}
                    data-paused={!on}
                    className={cn(
                      "col-start-1 row-start-1 transition-[opacity,transform] duration-700 ease-cine",
                      on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
                    )}
                  >
                    <Preview />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
