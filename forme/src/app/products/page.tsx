import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { CommercePreview } from "@/components/previews/CommercePreview";
import { RoutePreview } from "@/components/previews/RoutePreview";
import { WorkflowPreview } from "@/components/previews/WorkflowPreview";
import { FinalCta } from "@/components/sections/FinalCta";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { ecosystemFlow, productColors, products } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Products",
  description: "AutomateHQ, MarketLoop and RouteX: automation, commerce and logistics in one connected ecosystem.",
};

const previews = [WorkflowPreview, CommercePreview, RoutePreview];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Three products. One ecosystem."
        lead="AutomateHQ, MarketLoop and RouteX each stand on their own and work best together. All three are in development."
      />
      <section data-theme="dark" className="bg-bg pb-10 text-fg">
        <Container>
          {products.map((p, i) => {
            const Preview = previews[i];
            return (
              <div
                key={p.id}
                className="grid items-center gap-12 border-t border-line py-20 lg:grid-cols-2 lg:gap-20"
              >
                <div className={i % 2 ? "lg:order-2" : undefined}>
                  <span className="chip">
                    <span className="chip-dot" style={{ backgroundColor: productColors[p.id] }} />
                    In development
                  </span>
                  <h2 className="display mt-6 text-5xl sm:text-6xl">{p.name}</h2>
                  <p className="mt-3 flex items-center gap-2 text-muted">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: productColors[p.id] }} />
                    {p.category}
                  </p>
                  <p className="display mt-8 text-3xl text-white/90">{p.tagline}</p>
                  <p className="mt-4 max-w-[46ch] text-lg text-muted">{p.summary}</p>
                  <Link
                    href={p.href}
                    className="mt-8 inline-block text-[15px] font-medium underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
                  >
                    Explore {p.name}
                  </Link>
                </div>
                <div className={i % 2 ? "lg:order-1" : undefined}>
                  <Preview />
                </div>
              </div>
            );
          })}
        </Container>
      </section>
      <section data-theme="light" className="section bg-bg text-fg">
        <Container>
          <SectionHeading
            title="How the three connect"
            lead="This is the flow FORME is designed around. Each step happens in one product and is passed on to the next."
          />
          <ol className="mt-16 grid gap-10 md:grid-cols-3">
            {ecosystemFlow.map((step, i) => (
              <li key={step.title} className="border-t border-line pt-6">
                <span className="display text-6xl">{i + 1}</span>
                <h3 className="mt-6 text-xl font-medium">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.product}</p>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <FinalCta />
    </>
  );
}
