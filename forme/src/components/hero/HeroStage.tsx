"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import { cn } from "@/lib/cn";
import { RingFallback } from "./RingFallback";

// The 3D scene (Three.js) is a separate download that only loads in the browser.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const noopSubscribe = () => () => {};

let webglSupport: boolean | null = null;
function detectWebgl(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const constrained =
      (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || nav.connection?.saveData === true;
    webglSupport = Boolean(gl) && !constrained;
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const getReduced = () => window.matchMedia(REDUCED).matches;

/** If the 3D scene crashes for any reason, the flat ring stays on screen instead of an error. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error("FORME: the 3D scene failed to start; showing the flat ring instead.", error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const webgl = useSyncExternalStore(noopSubscribe, detectWebgl, () => false);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);

  // Stop rendering 3D while the hero is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} data-theme="dark" className="relative isolate overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-[1600ms]",
            ready ? "opacity-0" : "opacity-100",
          )}
        >
          <div className="absolute -top-[4%] -right-[24%] h-[80vmin] w-[80vmin] md:top-[17%] md:right-[7%] md:h-[58vmin] md:w-[58vmin]">
            <RingFallback animated={!reduced} />
          </div>
        </div>
        {webgl ? (
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-[1600ms]",
              ready ? "opacity-100" : "opacity-0",
            )}
          >
            <SceneBoundary>
              <HeroScene
                eventSource={ref as RefObject<HTMLElement>}
                active={inView}
                reduced={reduced}
                onReady={() => setReady(true)}
              />
            </SceneBoundary>
          </div>
        ) : null}
      </div>
      {/* keeps the headline readable over the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
      />
      {children}
    </section>
  );
}
