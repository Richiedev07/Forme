import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SplitText } from "@/components/ui/SplitText";
import { ringArcPaths } from "@/lib/brand-geometry.mjs";
import { founder, productColors } from "@/lib/site-config";

const ARC_COLORS = [productColors.automatehq, productColors.marketloop, productColors.routex];

const ARCS = ringArcPaths(100, 100, 84, 26);

export function Founder() {
  const initials = founder.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3);
  return (
    <section data-theme="light" className="section bg-bg text-fg">
      <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
          {founder.photo ? (
            <Image
              src={founder.photo}
              alt={founder.name}
              fill
              sizes="(min-width: 1024px) 26rem, 80vw"
              className="rounded-full object-cover"
            />
          ) : (
            <>
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <g fill="none" strokeWidth="14">
                  {ARCS.map((d, i) => (
                    <path key={d} d={d} stroke={ARC_COLORS[i]} />
                  ))}
                </g>
              </svg>
              <span aria-hidden="true" className="display absolute inset-0 grid place-items-center text-6xl">
                {initials}
              </span>
            </>
          )}
        </div>
        <div>
          <SplitText as="h2" className="display text-[clamp(2.5rem,5.4vw,5rem)]" text={founder.name} />
          <p className="mt-4 text-lg text-muted">{founder.title}</p>
          <p className="mt-8 max-w-[52ch] text-xl leading-relaxed">{founder.statement}</p>
          {founder.bio ? (
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-muted">{founder.bio}</p>
          ) : (
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-muted">
              A full biography and portrait will be published here.
            </p>
          )}
          {founder.links.length > 0 ? (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {founder.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-medium underline decoration-black/30 underline-offset-[6px] hover:decoration-black"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
