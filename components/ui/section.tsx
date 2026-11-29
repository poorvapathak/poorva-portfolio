import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

/** The label-rail section used on every home section (spec §6). */
export function Section({
  id,
  label,
  title,
  intro,
  children,
  className,
}: {
  id?: string;
  label: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("border-t border-border py-20 lg:py-28", className)} aria-labelledby={id && `${id}-title`}>
      <div className="container">
        <Reveal className="mb-12 grid gap-y-6 md:mb-16 md:grid-cols-[minmax(0,10rem)_1fr] md:gap-x-10 lg:gap-x-16">
          <p className="font-mono text-small uppercase tracking-widest text-muted-foreground md:pt-4">{label}</p>
          <div className="max-w-[52ch]">
            <h2 id={id && `${id}-title`} className="mb-5 text-h1 font-semibold leading-tight">
              {title}
            </h2>
            {intro && <p className="leading-relaxed text-muted-foreground">{intro}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
