import { Container } from "@/components/ui/Container";
import { PageHero } from "./PageHero";

export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero title={title} lead={intro} />
      <section data-theme="light" className="section bg-bg text-fg">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div role="note" className="rounded-2xl border border-line p-5 text-[15px] leading-relaxed">
              <p className="font-medium">Draft for review</p>
              <p className="mt-2 text-muted">
                This document has not been reviewed by a lawyer. It must be reviewed and completed, including every
                item marked [To be confirmed], before FORME launches.
              </p>
            </div>
          </div>
          <div className="max-w-[68ch]">
            {sections.map((s) => (
              <section key={s.heading} className="border-t border-line py-9 first:border-t-0 first:pt-0">
                <h2 className="display text-3xl">{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-4 text-[17px] leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
