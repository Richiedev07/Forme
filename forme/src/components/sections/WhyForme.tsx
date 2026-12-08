import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyForme } from "@/lib/site-config";

export function WhyForme() {
  return (
    <section data-theme="light" className="section bg-bg text-fg">
      <Container className="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            title="Fewer tools. Fewer hand-offs. One source of truth."
            lead="FORME replaces the patchwork of spreadsheets, inboxes and separate apps that most growing businesses run on."
          />
        </div>
        <ul className="border-t border-line">
          {whyForme.map((item) => (
            <li
              key={item.title}
              className="grid gap-4 border-b border-line py-9 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] sm:gap-10"
            >
              <h3 className="display text-3xl sm:text-4xl">{item.title}</h3>
              <p className="text-[17px] leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
