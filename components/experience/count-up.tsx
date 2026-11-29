"use client";

import { useEffect, useRef, useState } from "react";

const format = (n: number, decimals: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * A number that counts up from 0 when it scrolls into view while `active`.
 * The final value is in the server HTML, so it reads correctly without JavaScript and for search engines.
 */
export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  active = true,
  duration = 1400,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  active?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !active || done.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        done.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame) {
        cancelAnimationFrame(frame);
        setShown(value); // never leave a half-counted number behind
      }
    };
  }, [active, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {format(decimals ? shown : Math.round(shown), decimals)}
      {suffix}
    </span>
  );
}
