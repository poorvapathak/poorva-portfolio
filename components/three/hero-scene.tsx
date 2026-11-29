"use client";

import { Float, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree, type RootState } from "@react-three/fiber";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/** Pointer position shared by the scene, in 0..1 coordinates of the hero (y up). */
type Pointer = { x: number; y: number; energy: number; movedAt: number };

/** CSS colours are oklch(); three.js needs sRGB. Let the browser convert via a 1px canvas. */
function cssColor(name: string): THREE.Color {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!ctx) return new THREE.Color("#336");
  ctx.fillStyle = value || "#336";
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
}

type Palette = { ink: THREE.Color; primary: THREE.Color; accent: THREE.Color; muted: THREE.Color };

function usePalette(): Palette | null {
  const { resolvedTheme } = useTheme();
  const [palette, setPalette] = useState<Palette | null>(null);
  useEffect(() => {
    // wait one frame so the theme class has been applied before reading variables
    const id = requestAnimationFrame(() =>
      setPalette({
        ink: cssColor("--foreground"),
        primary: cssColor("--primary"),
        accent: cssColor("--accent"),
        muted: cssColor("--muted-foreground"),
      }),
    );
    return () => cancelAnimationFrame(id);
  }, [resolvedTheme]);
  return palette;
}

/* ───────────────────────── Flowing lines that bend around the cursor ───────────────────────── */

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uAspect;
  uniform vec2 uMouse;
  uniform float uEnergy;
  uniform vec3 uLine;
  uniform vec3 uGlow;
  uniform float uOpacity;

  void main() {
    vec2 p = vec2(vUv.x * uAspect, vUv.y);
    vec2 m = vec2(uMouse.x * uAspect, uMouse.y);
    float d = distance(p, m);
    float bump = exp(-d * d * 14.0) * uEnergy;

    // gentle travelling waves + a swell that pushes lines away from the cursor
    float y = vUv.y;
    y += 0.022 * sin(vUv.x * 5.0 + uTime * 0.35);
    y += 0.012 * sin(vUv.x * 11.0 - uTime * 0.5 + vUv.y * 4.0);
    y += bump * 0.05 * sign(vUv.y - uMouse.y + 0.0001);

    float n = y * 34.0;
    float f = fract(n);
    float dist = min(f, 1.0 - f);
    float w = fwidth(n);
    float line = 1.0 - smoothstep(0.0, w * 1.4, dist);

    // fade towards the edges so the lines feel like they live in the paper
    float edge = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
    float side = mix(0.45, 1.0, smoothstep(0.15, 0.7, vUv.x));
    vec3 col = mix(uLine, uGlow, clamp(bump * 1.6, 0.0, 1.0));
    float alpha = line * edge * side * (uOpacity + bump * 0.35);
    gl_FragColor = vec4(col, alpha);
  }
`;

function FlowLines({ pointer, palette, isDark }: { pointer: React.RefObject<Pointer>; palette: Palette; isDark: boolean }) {
  const { viewport, size } = useThree();
  const material = useRef<THREE.ShaderMaterial>(null);
  const smooth = useRef({ x: 0.5, y: 0.5, energy: 0 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uEnergy: { value: 0 },
      uLine: { value: new THREE.Color() },
      uGlow: { value: new THREE.Color() },
      uOpacity: { value: 0.12 },
    }),
    [],
  );

  useFrame((_, delta) => {
    const m = material.current;
    if (!m) return;
    const p = pointer.current;
    const s = smooth.current;
    const k = 1 - Math.exp(-delta * 6);
    s.x += (p.x - s.x) * k;
    s.y += (p.y - s.y) * k;
    // the swell settles a second or two after the cursor stops
    const restingFor = (performance.now() - p.movedAt) / 1000;
    s.energy += (p.energy * Math.exp(-restingFor * 0.9) - s.energy) * k;

    m.uniforms.uTime.value += delta;
    m.uniforms.uAspect.value = size.width / size.height;
    m.uniforms.uMouse.value.set(s.x, s.y);
    m.uniforms.uEnergy.value = s.energy;
    m.uniforms.uLine.value.copy(palette.primary);
    m.uniforms.uGlow.value.copy(palette.accent);
    m.uniforms.uOpacity.value = isDark ? 0.22 : 0.17;
  });

  return (
    <mesh position={[0, 0, -2]}>
      <planeGeometry args={[viewport.width * 1.6, viewport.height * 1.6]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

/* ───────────────────────── Small floating 3D bar chart ───────────────────────── */

const BARS = [0.55, 0.85, 1.2, 1.7];

function BarChart3D({ pointer, palette }: { pointer: React.RefObject<Pointer>; palette: Palette }) {
  const group = useRef<THREE.Group>(null);
  const { viewport, size } = useThree();

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const p = pointer.current;
    const k = 1 - Math.exp(-delta * 4);
    const targetY = -0.55 + (p.x - 0.5) * 0.8 + Math.sin(state.clock.elapsedTime * 0.3) * 0.25;
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += ((0.5 - p.y) * 0.5 + 0.18 - g.rotation.x) * k;
  });

  // Anchor in pixels: the chart's base sits in the empty space right of the name, ~300px in from the edge.
  const px = size.width - Math.max(300, (size.width - 1400) / 2 + 300);
  const py = 330;
  const x = (px / size.width - 0.5) * viewport.width;
  const y = (0.5 - py / size.height) * viewport.height;
  const scale = (105 / size.width) * viewport.width; // chart is ~260px wide on screen

  return (
    <group position={[x, y, 0]} scale={scale}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <group ref={group}>
          <RoundedBox args={[2.5, 0.08, 1.2]} radius={0.04} position={[0, -0.04, 0]}>
            <meshStandardMaterial color={palette.muted} transparent opacity={0.35} roughness={0.8} />
          </RoundedBox>
          {BARS.map((h, i) => (
            <RoundedBox key={i} args={[0.42, h, 0.42]} radius={0.06} smoothness={3} position={[-0.87 + i * 0.58, h / 2, 0]}>
              <meshStandardMaterial
                color={i === BARS.length - 1 ? palette.accent : palette.primary}
                roughness={0.35}
                metalness={0.1}
              />
            </RoundedBox>
          ))}
          {/* trend dot hovering over the tallest bar */}
          <mesh position={[0.87, BARS[3] + 0.38, 0]}>
            <sphereGeometry args={[0.11, 24, 24]} />
            <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.4} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

/* ───────────────────────── Scene ───────────────────────── */

export default function HeroScene({ active }: { active: boolean }) {
  const palette = usePalette();
  const { resolvedTheme } = useTheme();
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0.7, y: 0.6, energy: 0, movedAt: 0 });
  const [showChart, setShowChart] = useState(false);
  const root = useRef<RootState | null>(null);

  // Start/stop the render loop directly. R3F applies the frameloop prop in a layout effect, and those
  // don't run while Next keeps this page alive but hidden, so the cleanup below is what actually stops it.
  useEffect(() => {
    root.current?.setFrameloop(active ? "always" : "never");
    return () => root.current?.setFrameloop("never");
  }, [active]);

  // The canvas ignores pointer events (so text stays selectable); track the pointer on the window.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = wrapper.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      const p = pointer.current;
      p.x = (e.clientX - r.left) / r.width;
      p.y = 1 - (e.clientY - r.top) / r.height;
      const resting = (performance.now() - p.movedAt) / 1000;
      p.energy = Math.min(1, p.energy * Math.exp(-resting * 0.9) + 0.25);
      p.movedAt = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // The 3D chart only appears when there is room beside the text.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const update = () => setShowChart(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!palette) return null;

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={(state) => {
          root.current = state;
        }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 4]} intensity={1.6} />
        <directionalLight position={[-4, -2, 2]} intensity={0.4} />
        <FlowLines pointer={pointer} palette={palette} isDark={resolvedTheme === "dark"} />
        {showChart && <BarChart3D pointer={pointer} palette={palette} />}
      </Canvas>
    </div>
  );
}
