import type { CSSProperties, ReactNode } from "react";
import { RingFallback } from "@/components/hero/RingFallback";
import { Container } from "@/components/ui/Container";
import { SplitText } from "@/components/ui/SplitText";

export function PageHero({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <section data-theme="dark" className="relative isolate overflow-hidden bg-bg pt-40 pb-20 text-fg sm:pt-48 sm:pb-28">
      <div
        aria-hidden="true"
        className="absolute -top-[30%] -right-[18%] -z-10 h-[46rem] w-[46rem] opacity-30"
      >
        <RingFallback />
      </div>
      <Container>
        <SplitText as="h1" text={title} delay={150} className="display max-w-[16ch] text-[clamp(3rem,7.5vw,7rem)]" />
        {lead ? (
          <p
            data-reveal="fade"
            style={{ "--d": "700ms" } as CSSProperties}
            className="mt-8 max-w-[52ch] text-lg text-muted sm:text-xl"
          >
            {lead}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
