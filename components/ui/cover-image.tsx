"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** A project cover that shows a shimmering skeleton until the image has loaded. */
export function CoverImage({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 768px) 40vw, 100vw",
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  // Above-the-fold (priority) images show straight away; others fade in over a skeleton.
  const [loaded, setLoaded] = useState(priority);

  return (
    <div className={cn("relative aspect-[8/5] overflow-hidden rounded-lg bg-card ring-1 ring-border", !loaded && "skeleton", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        // SVG covers are already tiny and sharp; raster images go through the optimiser.
        unoptimized={src.endsWith(".svg")}
        onLoad={() => setLoaded(true)}
        // If the image finished loading before hydration, onLoad never fires: check on mount.
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setLoaded(true);
        }}
        className={cn("object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}
