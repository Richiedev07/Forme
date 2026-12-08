import type { Metadata } from "next";
import { ContactForm } from "@/components/pages/ContactForm";
import { PageHero } from "@/components/pages/PageHero";
import { Container } from "@/components/ui/Container";
import { company } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to the FORME team about the products, pricing or early access.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Talk to FORME."
        lead="Questions about the products, pricing or early access? Send a message and the FORME team will read it."
      />
      <section data-theme="dark" className="bg-bg pb-28 text-fg">
        <Container className="grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-24">
          <div>
            <h2 className="text-sm text-muted">Email</h2>
            <a
              href={`mailto:${company.email}`}
              className="mt-3 inline-block text-xl underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
            >
              {company.email}
            </a>
            {company.phone ? (
              <>
                <h2 className="mt-10 text-sm text-muted">Phone</h2>
                <p className="mt-3 text-xl">{company.phone}</p>
              </>
            ) : null}
            {company.address ? (
              <>
                <h2 className="mt-10 text-sm text-muted">Address</h2>
                <p className="mt-3 text-xl">{company.address}</p>
              </>
            ) : null}
            <p className="mt-10 max-w-[32ch] text-muted">FORME serves businesses worldwide.</p>
          </div>
          <div data-spot className="glass rounded-[1.75rem] p-7 sm:p-10">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
