import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlanList } from "./PlanList";

export function PricingSection() {
  return (
    <section data-theme="dark" className="section border-t border-line bg-bg text-fg">
      <Container>
        <SectionHeading
          title="Plans for every stage of a business."
          lead="FORME is still in development, so final prices and limits are not published yet. This is how plans will be structured."
        />
        <div className="mt-16">
          <PlanList />
        </div>
        <p className="mt-8 max-w-[60ch] text-sm text-muted">
          Subscriptions will be available monthly or annually, for one product or the whole ecosystem.{" "}
          <Link href="/pricing" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            How billing will work
          </Link>
        </p>
      </Container>
    </section>
  );
}
