import { DashboardPreview } from "@/components/previews/DashboardPreview";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { intelligence } from "@/lib/site-config";

export function Intelligence() {
  return (
    <section data-theme="dark" className="section overflow-hidden border-t border-line bg-bg text-fg">
      <Container className="grid items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <SectionHeading
            title="See the whole business in one view."
            lead="One dashboard reads from the same records as every product, so revenue, orders, shipments and automations always agree."
          />
          <ul className="mt-10 flex flex-col border-t border-line">
            {intelligence.map((item) => (
              <li key={item} className="border-b border-line py-4 text-[17px] text-white/85">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[46ch] text-sm text-muted">
            FORME dashboards are designed to show only figures calculated from your own records. The layout shown
            here is an illustration and contains no real numbers.
          </p>
        </div>
        <div data-parallax="0.06">
          <DashboardPreview />
        </div>
      </Container>
    </section>
  );
}
