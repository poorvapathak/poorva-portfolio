"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js lives only in this lazy chunk; it never blocks the first paint.
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

function canRun3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext(); // free the probe context straight away
    return !!gl;
  } catch {
    return false;
  }
}

/**
 * Behind the hero: a soft static wash that is always there, and the WebGL scene on top of it
 * once the browser is idle, the hero is on screen, and the device can handle it.
 */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!canRun3D()) return;
    const start = () => setEnabled(true);
    const idle = window.requestIdleCallback?.(start, { timeout: 1500 }) ?? window.setTimeout(start, 300);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => {
      observer.disconnect();
      // Next keeps a visited page alive but hidden; stop rendering until it is shown again.
      setVisible(false);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_30%,color-mix(in_oklch,var(--primary)_9%,transparent),transparent)]" />
      {enabled && (
        <div className="absolute inset-0 animate-[fade-in_1.2s_ease_both]">
          <HeroScene active={visible} />
        </div>
      )}
      {/* keeps the text side readable over the lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,var(--background))]" />
    </div>
  );
}
