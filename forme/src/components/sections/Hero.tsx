import type { CSSProperties } from "react";
import { HeroStage } from "@/components/hero/HeroStage";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitText } from "@/components/ui/SplitText";

export function Hero() {
  return (
    <HeroStage>
      <Container className="relative z-10 flex min-h-[100svh] flex-col justify-end pt-36 pb-14 sm:pb-20">
        <div data-scroll-fade>
          <h1 className="display max-w-[14.5ch] text-[clamp(3.2rem,7.6vw,8.8rem)]">
            <SplitText text="Shape the Future of Your Business." delay={350} />
          </h1>
          <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <p
              data-reveal="fade"
              style={{ "--d": "1100ms" } as CSSProperties}
              className="max-w-[46ch] text-lg text-white/70 sm:text-xl"
            >
              Everything your business needs to automate, operate and scale. Connected through one intelligent
              ecosystem.
            </p>
            <div
              data-reveal="fade"
              style={{ "--d": "1300ms" } as CSSProperties}
              className="flex flex-wrap gap-3"
            >
              <Magnetic>
                <ButtonLink href="#ecosystem">Explore FORME</ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="/products" variant="glass">
                  Discover Our Products
                </ButtonLink>
              </Magnetic>
            </div>
          </div>
        </div>
      </Container>
    </HeroStage>
  );
}
