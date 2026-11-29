import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { experience } from "@/lib/content";
import { formatRange } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      label="Experience"
      title="Where I've worked."
      intro="Four roles across pricing analytics, product analytics, full-stack AI and data operations."
    >
      <ol className="relative md:ml-[calc(10rem+2.5rem)] lg:ml-[calc(10rem+4rem)]">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.start}`} className="relative border-l border-border pb-14 pl-8 last:pb-0">
            <span
              aria-hidden
              className={
                i === 0
                  ? "absolute -left-[7px] top-2 size-3.5 rounded-full bg-accent ring-4 ring-background"
                  : "absolute -left-[5px] top-2.5 size-2.5 rounded-full bg-muted-foreground/60 ring-4 ring-background"
              }
            />
            <Reveal>
              <p className="font-mono text-small uppercase tracking-wider text-muted-foreground">
                {formatRange(job.start, job.end)} · {job.type}
              </p>
              <h3 className="mt-2 text-h3 font-semibold leading-tight">
                {job.role}
                <span className="text-primary">
                  {" "}
                  @ {job.company}
                </span>
              </h3>
              {job.companyNote && <p className="mt-1 text-sm text-muted-foreground">{job.companyNote}</p>}
              <p className="mt-3 max-w-[65ch] leading-relaxed">{job.summary}</p>
              <ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-5 marker:text-muted-foreground">
                {job.bullets.map((b) => (
                  <li key={b.lead} className="leading-relaxed text-muted-foreground">
                    <strong className="font-semibold text-foreground">{b.lead}:</strong> {b.text}
                  </li>
                ))}
              </ul>
              {job.tags.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
                  {job.tags.map((t) => (
                    <li key={t} className="rounded bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
