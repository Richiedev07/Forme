import Link from "next/link";
import type { ComponentType, CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitText } from "@/components/ui/SplitText";
import { FinalCta } from "@/components/sections/FinalCta";
import { productColors, products, type Product } from "@/lib/site-config";

export function ProductPage({
  product,
  Preview,
}: {
  product: Product;
  Preview: ComponentType<{ className?: string }>;
}) {
  const others = products.filter((p) => p.id !== product.id);
  return (
    <>
      <section data-theme="dark" className="relative isolate overflow-hidden bg-bg pt-40 pb-20 text-fg sm:pt-48 sm:pb-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-14">
          <div>
            <span className="chip">
              <span className="chip-dot" style={{ backgroundColor: productColors[product.id] }} />
              {product.status === "in-development" ? "In development" : "Available"}
            </span>
            <SplitText
              as="h1"
              text={product.name}
              delay={150}
              className="display mt-8 block text-[clamp(3rem,6vw,5.5rem)]"
            />
            <p className="mt-2 text-muted">{product.category}</p>
            <p
              data-reveal="fade"
              style={{ "--d": "600ms" } as CSSProperties}
              className="display mt-10 text-3xl text-white/90 sm:text-4xl"
            >
              {product.tagline}
            </p>
            <p
              data-reveal="fade"
              style={{ "--d": "750ms" } as CSSProperties}
              className="mt-5 max-w-[46ch] text-lg text-muted"
            >
              {product.summary}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Ask about {product.name}</ButtonLink>
              <ButtonLink href="/pricing" variant="glass">
                See pricing
              </ButtonLink>
            </div>
          </div>
          <Preview />
        </Container>
      </section>

      <section data-theme="light" className="section bg-bg text-fg">
        <Container>
          <SectionHeading title={`What ${product.name} is built to do`} titleClassName="max-w-[18ch]" />
          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {product.featureGroups.map((group) => (
              <div key={group.title}>
                <h3 className="display flex items-center gap-3 text-3xl">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: productColors[product.id] }} />
                  {group.title}
                </h3>
                <ul className="mt-6 border-t border-line">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-line py-3.5 text-[16px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-[60ch] text-sm text-muted">
            {product.name} is in development. This list describes what it is being built to do, not what is available
            today.
          </p>
        </Container>
      </section>

      <section data-theme="dark" className="section bg-bg text-fg">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
          <SectionHeading title="Connected to the rest of FORME" titleClassName="max-w-[14ch]" />
          <div>
            <ul className="border-t border-line">
              {product.connects.map((line) => (
                <li key={line} className="border-b border-line py-6 text-xl text-white/90">
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted">
              Also part of the ecosystem:{" "}
              {others.map((o, i) => (
                <span key={o.id}>
                  <Link href={o.href} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    {o.name}
                  </Link>
                  {i < others.length - 1 ? " and " : "."}
                </span>
              ))}
            </p>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
