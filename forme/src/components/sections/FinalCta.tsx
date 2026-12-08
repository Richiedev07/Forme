import { RingFallback } from "@/components/hero/RingFallback";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/ui/Magnetic";
import { SplitText } from "@/components/ui/SplitText";

export function FinalCta() {
  return (
    <section data-theme="dark" className="section relative isolate overflow-hidden border-t border-line bg-bg text-fg">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 opacity-25"
      >
        <RingFallback />
      </div>
      <Container className="text-center">
        <SplitText
          as="h2"
          className="display mx-auto max-w-[16ch] text-[clamp(2.75rem,7vw,7rem)]"
          text="Your business deserves a better operating system."
        />
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <ButtonLink href="/contact">Talk to FORME</ButtonLink>
          </Magnetic>
          <Magnetic>
            <ButtonLink href="/products" variant="glass">
              Explore the products
            </ButtonLink>
          </Magnetic>
        </div>
      </Container>
    </section>
  );
}
