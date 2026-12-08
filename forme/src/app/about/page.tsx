import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { Founder } from "@/components/sections/Founder";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { company, principles } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description: "FORME is an international business technology company building one connected ecosystem for automation, commerce and logistics.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Built for how businesses really run." lead={company.positioning + "."} />
      <section data-theme="light" className="section bg-bg text-fg">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
          <SectionHeading title="What FORME is" titleClassName="max-w-[10ch]" />
          <div className="flex max-w-[60ch] flex-col gap-6 text-xl leading-relaxed">
            <p>
              FORME is building one connected ecosystem of three products: AutomateHQ for business automation,
              MarketLoop for commerce management and RouteX for logistics management.
            </p>
            <p className="text-muted">
              The aim is simple. A business should be able to automate its routine work, sell and deliver from a
              single account, with every number coming from its own records.
            </p>
            <p className="text-muted">
              Where FORME is today: the brand and the public website are in place. The platform behind them is being
              built in phases, starting with accounts and workspaces, then the shared dashboard, then each product.
            </p>
          </div>
        </Container>
      </section>
      <section data-theme="dark" className="section bg-bg text-fg">
        <Container>
          <SectionHeading title="How we work" titleClassName="max-w-[12ch]" />
          <ul className="mt-16 grid gap-x-16 md:grid-cols-2">
            {principles.map((p) => (
              <li key={p.title} className="border-t border-line py-8">
                <h3 className="display text-3xl">{p.title}</h3>
                <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Founder />
      <FinalCta />
    </>
  );
}
