import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { PlanList } from "@/components/sections/PlanList";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { billingNotes } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pricing",
  description: "How FORME plans and subscriptions will be structured.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Plans for every stage of a business."
        lead="FORME is in development, so final prices and limits are not published yet. This page shows how plans will be structured, and we will publish the numbers here before launch."
      />
      <section data-theme="dark" className="bg-bg pb-24 text-fg">
        <Container>
          <PlanList />
        </Container>
      </section>
      <section data-theme="light" className="section bg-bg text-fg">
        <Container>
          <SectionHeading title="How billing will work" titleClassName="max-w-[14ch]" />
          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {billingNotes.map((n) => (
              <li key={n.title} className="border-t border-line pt-6">
                <h3 className="display text-3xl">{n.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{n.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-[60ch] text-sm text-muted">
            Online payments are not switched on. They will be enabled only after the payment providers are connected
            and tested end to end.
          </p>
        </Container>
      </section>
      <FinalCta />
    </>
  );
}
