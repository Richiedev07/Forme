import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section data-theme="dark" className="flex min-h-[85svh] items-center bg-bg pt-32 text-fg">
      <Container>
        <h1 className="display text-[clamp(3rem,8vw,7rem)]">This page is not here.</h1>
        <p className="mt-6 max-w-[46ch] text-lg text-muted">
          The address may have changed, or the page may not exist yet.
        </p>
        <div className="mt-10">
          <ButtonLink href="/">Back to FORME</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
