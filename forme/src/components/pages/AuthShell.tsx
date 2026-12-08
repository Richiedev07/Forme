import Link from "next/link";
import { RingFallback } from "@/components/hero/RingFallback";
import { Container } from "@/components/ui/Container";
import { SplitText } from "@/components/ui/SplitText";

const inputClass =
  "h-12 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 text-[16px] text-white placeholder:text-white/35";

/**
 * Sign-in and registration screens. Accounts are built in the next phase, so the form is shown
 * but switched off, with a plain explanation. Nothing here pretends to log anyone in.
 */
export function AuthShell({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";
  return (
    <section data-theme="dark" className="relative isolate min-h-[100svh] overflow-hidden bg-bg pt-32 pb-16 text-fg">
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-[22%] -z-10 h-[90vmin] w-[90vmin] -translate-y-1/2 opacity-30"
      >
        <RingFallback />
      </div>
      <Container className="grid min-h-[70svh] items-center gap-12 lg:grid-cols-2 lg:gap-24">
        <div>
          <SplitText
            as="h1"
            className="display text-[clamp(2.75rem,6vw,5.5rem)]"
            text={isLogin ? "Welcome back." : "Create your FORME account."}
          />
          <p className="mt-6 max-w-[44ch] text-lg text-muted">
            {isLogin
              ? "Sign in to reach your workspaces, products and dashboard."
              : "One account for AutomateHQ, MarketLoop and RouteX. You will create your business and workspace right after."}
          </p>
        </div>
        <div data-spot className="glass rounded-[1.75rem] p-7 sm:p-10">
          <div role="note" className="rounded-2xl border border-white/15 bg-white/[0.05] p-4 text-sm leading-relaxed text-white/80">
            Accounts are not open yet. Sign-in and registration are built in the next phase, together with the secure
            database behind them.{" "}
            <Link href="/contact" className="text-white underline decoration-white/40 underline-offset-4">
              Contact us
            </Link>{" "}
            to hear when FORME opens.
          </div>
          <form className="mt-6 flex flex-col gap-4" aria-label={isLogin ? "Sign in" : "Create account"}>
            <fieldset disabled className="flex flex-col gap-4 opacity-60">
              <legend className="sr-only">{isLogin ? "Sign in details" : "Account details"}</legend>
              {!isLogin ? (
                <label className="flex flex-col gap-2 text-sm text-white/70">
                  Full name
                  <input className={inputClass} type="text" autoComplete="name" />
                </label>
              ) : null}
              <label className="flex flex-col gap-2 text-sm text-white/70">
                Work email
                <input className={inputClass} type="email" autoComplete="email" />
              </label>
              <label className="flex flex-col gap-2 text-sm text-white/70">
                Password
                <input className={inputClass} type="password" autoComplete={isLogin ? "current-password" : "new-password"} />
              </label>
            </fieldset>
            <button type="button" disabled className="mt-2 h-12 rounded-full bg-white/20 font-medium text-white/50">
              {isLogin ? "Sign in" : "Create account"}
            </button>
          </form>
          <p className="mt-6 text-sm text-muted">
            {isLogin ? "New to FORME? " : "Already have an account? "}
            <Link
              href={isLogin ? "/register" : "/login"}
              className="text-white underline decoration-white/40 underline-offset-4"
            >
              {isLogin ? "Create an account" : "Sign in"}
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
