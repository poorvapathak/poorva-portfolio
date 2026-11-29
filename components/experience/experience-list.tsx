"use client";

import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react";
import { useId, useState } from "react";
import type { Experience } from "@/lib/content";
import { cn, formatRange } from "@/lib/utils";
import { CountUp } from "./count-up";
import { ExperienceVisual } from "./visuals";

/** Expandable role cards: click a role to open its numbers, illustration and details. The first is open. */
export function ExperienceList({ jobs }: { jobs: Experience[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ol className="space-y-5 md:ml-[calc(10rem+2.5rem)] lg:ml-[calc(10rem+4rem)]">
      {jobs.map((job, i) => (
        <RoleCard
          key={`${job.company}-${job.start}`}
          job={job}
          current={job.end === null}
          isOpen={open.has(i)}
          onToggle={() => toggle(i)}
        />
      ))}
    </ol>
  );
}

function RoleCard({
  job,
  current,
  isOpen,
  onToggle,
}: {
  job: Experience;
  current: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();
  const lead = job.metrics[0];

  return (
    <li
      data-open={isOpen}
      className={cn(
        "xp group/card relative rounded-xl border bg-card/50 transition-[border-color,box-shadow] duration-300",
        isOpen ? "border-primary/40 shadow-lg shadow-primary/5" : "border-border hover:border-primary/30",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-4 left-0 w-1 rounded-r-full transition-colors",
          current ? "bg-accent" : isOpen ? "bg-primary/60" : "bg-transparent",
        )}
      />

      <div className="flex flex-wrap items-start gap-x-6 gap-y-3 p-5 md:p-6">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="min-w-0 flex-1 cursor-pointer rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
        >
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-small uppercase tracking-wider text-muted-foreground">
            {current && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2 py-0.5 text-[0.7rem] text-accent">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                Now
              </span>
            )}
            <span>
              {formatRange(job.start, job.end)}
              {job.type && ` · ${job.type}`}
              {job.location && ` · ${job.location}`}
            </span>
          </span>
          <span className="mt-2 flex items-start justify-between gap-4">
            <span className="block text-h3 font-semibold leading-tight">{job.role}</span>
            <ChevronDownIcon
              aria-hidden
              size={22}
              className={cn(
                "mt-1 shrink-0 text-muted-foreground transition-transform duration-300 group-hover/card:text-primary",
                isOpen && "rotate-180 text-primary",
              )}
            />
          </span>
          <span className="mt-2 block max-w-[65ch] leading-relaxed text-muted-foreground">{job.summary}</span>
          <span className="sr-only">{isOpen ? "Hide details" : "Show details"}</span>
        </button>
      </div>

      <div className="-mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 px-5 pb-5 md:px-6">
        <CompanyName job={job} />
        {!isOpen && lead && (
          <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
            {lead.prefix}
            {lead.value.toLocaleString("en-US")}
            {lead.suffix} {lead.label}
          </span>
        )}
      </div>

      <div
        id={panelId}
        role="region"
        aria-label={`${job.role} at ${job.company}`}
        inert={!isOpen}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.3,1)]",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-border px-5 pb-6 pt-6 md:px-6">
            {job.metrics.length > 0 && (
              <ul
                className={cn(
                  "grid grid-cols-2 gap-3",
                  job.metrics.length >= 4 ? "lg:grid-cols-4" : job.metrics.length === 3 && "lg:grid-cols-3",
                )}
                aria-label="Key numbers"
              >
                {job.metrics.map((m, k) => (
                  <li
                    key={m.label}
                    className="kpi-card rounded-lg border border-border bg-background/70 p-4 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                    style={{ animationDelay: `${k * 0.45}s` }}
                  >
                    <p className="font-mono text-2xl font-semibold text-primary md:text-[1.7rem]">
                      <CountUp value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} active={isOpen} />
                    </p>
                    <p className="mt-1.5 text-sm leading-snug text-muted-foreground">{m.label}</p>
                  </li>
                ))}
              </ul>
            )}

            <div className={cn("mt-6 grid gap-8", job.visual && "lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)]")}>
              <ul className="space-y-3">
                {job.bullets.map((b) => (
                  <li key={b.lead} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-muted-foreground">
                      <strong className="font-semibold text-foreground">{b.lead}:</strong> {b.text}
                    </span>
                  </li>
                ))}
              </ul>
              {job.visual && (
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <ExperienceVisual kind={job.visual} />
                </div>
              )}
            </div>

            {job.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
                {job.tags.map((t) => (
                  <li key={t} className="rounded bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function CompanyName({ job }: { job: Experience }) {
  const label = (
    <>
      <span className="font-serif text-lg font-semibold">{job.company}</span>
      {job.companyNote && <span className="text-sm text-muted-foreground"> · {job.companyNote}</span>}
    </>
  );
  if (!job.website) return <span className="text-primary">{label}</span>;
  return (
    <a
      href={job.website}
      target="_blank"
      rel="noopener noreferrer"
      className="group/co inline-flex items-center gap-1 rounded text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {label}
      <ArrowUpRightIcon
        aria-hidden
        size={16}
        className="transition-transform group-hover/co:-translate-y-0.5 group-hover/co:translate-x-0.5"
      />
      <span className="sr-only">(opens {job.company}&apos;s website in a new tab)</span>
    </a>
  );
}
