"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, Line, RoundedBox } from "@react-three/drei";
import { useCallback, useEffect, useMemo, useRef, type CSSProperties, type RefObject } from "react";
import { productColors } from "@/lib/site-config";

type PlaceLabel = (index: number, x: number, y: number, visible: boolean) => void;
type AnchorRefs = RefObject<(THREE.Object3D | null)[]>;
import * as THREE from "three";

/*
 * The hero scene: the FORME ring built from three glass segments (one per product)
 * around a bright core, with a floating glass interface card attached to each segment.
 * Colours are black, white and glass only, matching the brand.
 */

type Quality = "high" | "low";

const TAU = Math.PI * 2;
const RADIUS = 1.7;
const GAP = 0.4; // radians between segments, matches the logo
const ARC = TAU / 3 - GAP;
/** Segment centres at 12, 4 and 8 o'clock: AutomateHQ, MarketLoop, RouteX. */
const CENTRES = [Math.PI / 2, Math.PI / 2 - TAU / 3, Math.PI / 2 - (2 * TAU) / 3];
const LABELS = ["AutomateHQ", "MarketLoop", "RouteX"];
const TINTS = [productColors.automatehq, productColors.marketloop, productColors.routex];
const CARD_DIST = RADIUS + 1.05;
const CARD_POS: [number, number, number][] = CENTRES.map((a) => [
  Math.cos(a) * CARD_DIST * 0.82,
  Math.sin(a) * CARD_DIST * 0.74,
  0.35,
]);

// Scroll position (0 at the top, 1 when the hero has scrolled out), shared with the scene.
const scroll = { progress: 0 };

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function GlassMaterial({ quality, tint, mix = 0.2 }: { quality: Quality; tint: string; mix?: number }) {
  // The glass takes on the product colour; "mix" is how much of it is washed toward white.
  const color = useMemo(() => new THREE.Color(tint).lerp(new THREE.Color("#ffffff"), mix), [tint, mix]);
  if (quality === "high") {
    return (
      <meshPhysicalMaterial
        color={color}
        transmission={1}
        thickness={1.2}
        roughness={0.1}
        ior={1.5}
        clearcoat={1}
        clearcoatRoughness={0.04}
        envMapIntensity={1.25}
        attenuationColor={tint}
        attenuationDistance={2.2}
        emissive={tint}
        emissiveIntensity={mix < 0.5 ? 0.5 : 0.18}
      />
    );
  }
  return (
    <meshPhysicalMaterial
      color={color}
      transparent
      opacity={0.55}
      roughness={0.12}
      metalness={0.05}
      clearcoat={1}
      envMapIntensity={1.25}
      emissive={tint}
      emissiveIntensity={mix < 0.5 ? 0.5 : 0.2}
    />
  );
}

const white = (opacity: number) => (
  <meshBasicMaterial color="#ffffff" transparent opacity={opacity} toneMapped={false} depthWrite={false} />
);
const paint = (color: string, opacity: number) => (
  <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} depthWrite={false} />
);

function GlassRing({ quality }: { quality: Quality }) {
  const geometries = useMemo(() => {
    const inner = RADIUS - 0.21;
    const outer = RADIUS + 0.21;
    const depth = 0.34;
    return CENTRES.map((c) => {
      const shape = new THREE.Shape();
      shape.absarc(0, 0, outer, c - ARC / 2, c + ARC / 2, false);
      shape.absarc(0, 0, inner, c + ARC / 2, c - ARC / 2, true);
      shape.closePath();
      const g = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 5,
        curveSegments: 56,
      });
      g.translate(0, 0, -depth / 2);
      return g;
    });
  }, []);

  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries]);

  return (
    <group>
      {geometries.map((geometry, i) => (
        <mesh key={i} geometry={geometry}>
          <GlassMaterial quality={quality} tint={TINTS[i]} />
        </mesh>
      ))}
    </group>
  );
}

function Core() {
  const glow = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.16, "rgba(255,255,255,0.6)");
      g.addColorStop(0.5, "rgba(255,255,255,0.12)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
  useEffect(() => () => glow.dispose(), [glow]);

  return (
    <group>
      <sprite scale={[3.4, 3.4, 1]}>
        <spriteMaterial map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.85} />
      </sprite>
      <mesh>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <pointLight intensity={18} distance={9} decay={2} color="#ffffff" />
    </group>
  );
}

function Dust({ count }: { count: number }) {
  const positions = useMemo(() => {
    const rnd = seeded(7);
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (rnd() - 0.5) * 16;
      a[i * 3 + 1] = (rnd() - 0.5) * 9;
      a[i * 3 + 2] = (rnd() - 0.5) * 9 - 1.5;
    }
    return a;
  }, [count]);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.012;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#ffffff" transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* Tiny interface drawings on each card: one per product. */
function NodesGlyph({ color }: { color: string }) {
  const nodes: [number, number][] = [
    [-0.42, 0.14],
    [0.02, -0.1],
    [0.44, 0.16],
  ];
  return (
    <group>
      <Line points={[[-0.33, 0.12, 0], [-0.07, -0.08, 0]]} color={color} lineWidth={1.4} transparent opacity={0.8} />
      <Line points={[[0.1, -0.08, 0], [0.35, 0.14, 0]]} color={color} lineWidth={1.4} transparent opacity={0.8} />
      {nodes.map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <planeGeometry args={[0.17, 0.17]} />
          {paint(color, 0.95)}
        </mesh>
      ))}
    </group>
  );
}

function TilesGlyph({ color }: { color: string }) {
  const tiles: [number, number, number][] = [
    [-0.22, 0.15, 0.95],
    [0.22, 0.15, 0.55],
    [-0.22, -0.13, 0.55],
    [0.22, -0.13, 0.95],
  ];
  return (
    <group>
      {tiles.map(([x, y, o], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <planeGeometry args={[0.36, 0.23]} />
          {paint(color, o)}
        </mesh>
      ))}
      <mesh position={[0, -0.32, 0]}>
        <planeGeometry args={[0.8, 0.035]} />
        {paint(color, 0.5)}
      </mesh>
    </group>
  );
}

function RouteGlyph({ color }: { color: string }) {
  return (
    <group>
      <Line
        points={[[-0.5, -0.16, 0], [-0.18, 0.1, 0], [0.12, -0.08, 0], [0.48, 0.2, 0]]}
        color={color}
        lineWidth={1.6}
        transparent
        opacity={0.85}
      />
      <mesh position={[-0.5, -0.16, 0]}>
        <circleGeometry args={[0.065, 24]} />
        {paint(color, 1)}
      </mesh>
      <mesh position={[0.48, 0.2, 0]}>
        <circleGeometry args={[0.065, 24]} />
        {paint(color, 1)}
      </mesh>
    </group>
  );
}

const GLYPHS = [NodesGlyph, TilesGlyph, RouteGlyph];

function Cards({ quality, reduced, anchors }: { quality: Quality; reduced: boolean; anchors: AnchorRefs }) {
  return (
    <>
      {CARD_POS.map((pos, i) => {
        const Glyph = GLYPHS[i];
        const c = CENTRES[i];
        return (
          <group key={LABELS[i]}>
            <Line
              points={[
                [Math.cos(c) * (RADIUS + 0.3), Math.sin(c) * (RADIUS + 0.3), 0.05],
                [pos[0] * 0.8, pos[1] * 0.8, pos[2]],
              ]}
              color={TINTS[i]}
              lineWidth={1.4}
              transparent
              opacity={0.4}
            />
            <Float
              speed={reduced ? 0 : 1.1}
              rotationIntensity={0.15}
              floatIntensity={0.3}
              floatingRange={[-0.05, 0.05]}
            >
              <group position={pos}>
                <RoundedBox args={[1.35, 0.9, 0.07]} radius={0.07} smoothness={4}>
                  <GlassMaterial quality={quality} tint={TINTS[i]} mix={0.78} />
                </RoundedBox>
                <group position={[0, 0.04, 0.06]}>
                  <Glyph color={TINTS[i]} />
                </group>
                {/* Where this card's label is attached. The label itself is plain HTML (see HeroScene). */}
                <object3D
                  ref={(o) => {
                    anchors.current[i] = o;
                  }}
                  position={[0, -0.66, 0]}
                />
              </group>
            </Float>
          </group>
        );
      })}
    </>
  );
}

function Scene({ reduced, quality, placeLabel }: { reduced: boolean; quality: Quality; placeLabel: PlaceLabel }) {
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const anchors = useRef<(THREE.Object3D | null)[]>([]);
  const point = useMemo(() => new THREE.Vector3(), []);
  const { viewport, size } = useThree();
  const narrow = size.width < 820;
  const scale = narrow
    ? THREE.MathUtils.clamp(viewport.width / 6.0, 0.4, 0.8)
    : THREE.MathUtils.clamp(viewport.height / 8.8, 0.62, 0.9);
  const baseX = narrow ? 0 : viewport.width * 0.285;
  const baseY = narrow ? viewport.height * 0.2 : viewport.height * 0.04;

  useFrame((state, dt) => {
    const g = root.current;
    const n = inner.current;
    if (!g || !n) return;
    const p = scroll.progress;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.35 + state.pointer.x * 0.32, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.18 - state.pointer.y * 0.2 + p * 0.45, 3, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, baseY + p * 1.8, 3, dt);
    n.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.1;

    // Place the HTML labels under their cards (3D point -> screen pixels).
    for (let i = 0; i < LABELS.length; i++) {
      const anchor = anchors.current[i];
      if (!anchor) continue;
      anchor.getWorldPosition(point);
      point.project(state.camera);
      placeLabel(i, (point.x * 0.5 + 0.5) * state.size.width, (-point.y * 0.5 + 0.5) * state.size.height, point.z < 1);
    }
  });

  return (
    <>
      <ambientLight intensity={0.12} />
      {/* A studio of soft light panels, generated in code (no image download). */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3.4} position={[-4, 3, 3]} scale={[7, 2, 1]} color={TINTS[0]} />
        <Lightformer form="rect" intensity={2.6} position={[5, -2, 2]} scale={[3, 3, 1]} color={TINTS[2]} />
        <Lightformer form="rect" intensity={2.4} position={[4, 3, -1]} scale={[3, 2, 1]} color={TINTS[1]} />
        <Lightformer form="ring" intensity={2.4} position={[0, 0, -5]} scale={10} />
      </Environment>

      <group ref={root} position={[baseX, baseY, 0]} scale={scale} rotation={[0.18, -0.35, 0]}>
        <GlassRing quality={quality} />
        <group ref={inner}>
          <mesh>
            <torusGeometry args={[RADIUS * 0.6, 0.012, 12, 180]} />
            {white(0.35)}
          </mesh>
          <mesh>
            <torusGeometry args={[RADIUS * 0.38, 0.01, 12, 160]} />
            {white(0.22)}
          </mesh>
        </group>
        <Core />
        {CENTRES.map((c, i) => (
          <pointLight
            key={LABELS[i]}
            color={TINTS[i]}
            intensity={7}
            distance={4.5}
            decay={2}
            position={[Math.cos(c) * RADIUS * 0.55, Math.sin(c) * RADIUS * 0.55, 0.7]}
          />
        ))}
        <Cards quality={quality} reduced={reduced} anchors={anchors} />
      </group>

      <Dust count={quality === "high" ? 220 : 110} />
    </>
  );
}

export default function HeroScene({
  eventSource,
  active,
  reduced,
  onReady,
}: {
  eventSource: RefObject<HTMLElement>;
  active: boolean;
  reduced: boolean;
  onReady: () => void;
}) {
  const quality: Quality = useMemo(() => (window.innerWidth < 820 ? "low" : "high"), []);

  useEffect(() => {
    const onScroll = () => {
      scroll.progress = THREE.MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The label elements belong to this component; the scene only reports where they should go.
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const placeLabel = useCallback<PlaceLabel>((index, x, y, visible) => {
    const el = labels.current[index];
    if (!el) return;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    el.style.opacity = visible ? "1" : "0";
  }, []);

  return (
    <>
    <Canvas
      eventSource={eventSource}
      eventPrefix="client"
      frameloop={!active ? "never" : reduced ? "demand" : "always"}
      dpr={[1, quality === "high" ? 1.6 : 1.25]}
      camera={{ position: [0, 0, 9], fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        onReady();
      }}
    >
      <Scene reduced={reduced} quality={quality} placeLabel={placeLabel} />
    </Canvas>
    {/* Product labels: ordinary DOM nodes, moved by the scene each frame. No second React root is involved. */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {LABELS.map((label, i) => (
        <div
          key={label}
          ref={(el) => {
            labels.current[i] = el;
          }}
          className="hero-chip absolute top-0 left-0 opacity-0"
          style={{ "--dot": TINTS[i] } as CSSProperties}
        >
          {label}
        </div>
      ))}
    </div>
    </>
  );
}
