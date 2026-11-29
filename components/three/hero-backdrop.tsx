/** Placeholder until the 3D hero scene lands (P5): a soft static wash behind the hero. */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_30%,color-mix(in_oklch,var(--primary)_8%,transparent),transparent)]"
    />
  );
}
