"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "paper";
  download?: string;
  className?: string;
};

/**
 * A raised, pressable button: a coloured face sitting on a darker edge.
 * It tilts slightly toward the pointer and sinks when pressed.
 */
export function Button3D({ href, children, variant = "primary", download, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tilt-y", `${x * 14}deg`);
    el.style.setProperty("--tilt-x", `${-y * 18}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--tilt-x", "0deg");
    ref.current?.style.setProperty("--tilt-y", "0deg");
  };

  const inner = (
    <>
      <span className="btn-3d__edge" aria-hidden />
      <span className="btn-3d__face">{children}</span>
    </>
  );
  const shared = {
    className: cn("btn-3d", `btn-3d--${variant}`, className),
    onPointerMove: onMove,
    onPointerLeave: onLeave,
  };

  if (download || isExternal(href)) {
    const external = !download && href.startsWith("http");
    return (
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...shared}
      >
        <span ref={ref} className="contents">
          {inner}
        </span>
      </a>
    );
  }
  return (
    <Link href={href} {...shared}>
      <span ref={ref} className="contents">
        {inner}
      </span>
    </Link>
  );
}
