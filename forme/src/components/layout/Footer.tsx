import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { company, products } from "@/lib/site-config";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-sm text-muted">{title}</h2>
      <ul className="mt-5 flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[15px] text-white/85 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-theme="dark" className="relative overflow-hidden border-t border-line bg-bg text-fg">
      <Container className="grid gap-14 py-20 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-6 w-auto" />
          <p className="mt-6 max-w-[34ch] text-[15px] text-muted">{company.philosophy}</p>
          <p className="mt-6 text-sm text-muted">{company.positioning}</p>
          <a
            href={`mailto:${company.email}`}
            className="mt-2 inline-block text-[15px] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
          >
            {company.email}
          </a>
          {company.socials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {company.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener noreferrer" target="_blank" className="text-[15px] text-white/85 hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <Column title="Products" links={products.map((p) => ({ label: p.name, href: p.href }))} />
        <Column
          title="Company"
          links={[
            { label: "About", href: "/about" },
            { label: "Pricing", href: "/pricing" },
            { label: "Contact", href: "/contact" },
          ]}
        />
        <Column
          title="Legal"
          links={[
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Service", href: "/terms" },
          ]}
        />
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} FORME. All rights reserved.</p>
        <p>Platform status: {company.platformStatus}</p>
      </Container>
      <div aria-hidden="true" className="pointer-events-none px-5 pb-8 select-none sm:px-8 lg:px-12">
        <Logo className="mx-auto w-full max-w-[1360px] text-white opacity-[0.07]" />
      </div>
    </footer>
  );
}
