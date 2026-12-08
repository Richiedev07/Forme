import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/brand/Logo";
import { ProductGlyph } from "@/components/previews/ProductGlyph";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productColors, products } from "@/lib/site-config";

export function Ecosystem() {
  return (
    <section id="ecosystem" data-theme="dark" className="section bg-bg text-fg">
      <Container>
        <SectionHeading
          title="One ecosystem. Three powerful solutions."
          lead="Automation, commerce and logistics, built to work as one. Use a single product on its own, or connect all three."
          titleClassName="max-w-[15ch]"
        />
        <div className="relative mt-20 grid gap-6 lg:mt-28 lg:grid-cols-3 lg:pt-14">
          {/* The line that joins the three products to the FORME mark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-[16.66%] left-[16.66%] hidden h-px bg-line lg:block"
          />
          <div aria-hidden="true" className="absolute -top-5 left-1/2 hidden -translate-x-1/2 lg:block">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-black">
              <Logo variant="icon" className="h-5 w-5" />
            </span>
          </div>
          {products.map((p) => (
            <article
              key={p.id}
              data-spot
              style={{ "--accent": productColors[p.id] } as CSSProperties}
              className="glass accent-card relative flex flex-col rounded-[1.75rem] p-7 sm:p-9"
            >
              <span aria-hidden="true" className="absolute -top-14 left-1/2 hidden h-14 w-px bg-line lg:block" />
              <ProductGlyph id={p.id} className="h-24 w-auto self-start" />
              <h3 className="display mt-10 text-4xl sm:text-5xl">{p.name}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                {p.category}
              </p>
              <p className="mt-6 text-[17px] leading-relaxed text-white/80">{p.summary}</p>
              <ul className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[15px] text-white/75">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className="mt-auto pt-10 text-[15px] font-medium underline decoration-[var(--accent)] underline-offset-[6px] transition-colors hover:decoration-white"
              >
                Explore {p.name}
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
