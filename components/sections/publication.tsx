import { ArrowUpRightIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { certifications, publications } from "@/lib/content";

export function PublicationSection() {
  return (
    <Section id="research" label="Research" title="Published work.">
      <div className="grid gap-x-16 gap-y-14 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-10">
          {publications.map((p) => (
            <Reveal key={p.title}>
              <article className="rounded-xl border border-border bg-card p-6 md:p-8">
                <p className="mb-4 flex flex-wrap items-center gap-3 font-mono text-small uppercase tracking-wider text-muted-foreground">
                  <span className="rounded bg-accent/15 px-2 py-1 text-xs font-medium normal-case tracking-normal text-accent">
                    {p.status}
                  </span>
                  {p.venueShort} {p.year}
                </p>
                <h3 className="mb-2 text-h2 font-semibold leading-tight">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                      {p.title}
                      <ArrowUpRightIcon size={20} aria-hidden className="ml-1 inline" />
                    </a>
                  ) : (
                    p.title
                  )}
                </h3>
                <p className="mb-5 text-sm text-muted-foreground">{p.venue}</p>
                <ul className="list-disc space-y-2 pl-5 marker:text-muted-foreground">
                  {p.highlights.map((h) => (
                    <li key={h} className="leading-relaxed">
                      {h}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <h3 className="mb-4 font-mono text-small uppercase tracking-widest text-muted-foreground">Certifications</h3>
          <ul className="border-t border-border">
            {certifications.map((c) => (
              <li key={c.name} className="border-b border-border/60 py-4">
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-serif font-semibold hover:text-primary">
                    {c.name}
                  </a>
                ) : (
                  <p className="font-serif font-semibold">{c.name}</p>
                )}
                <p className="text-sm text-muted-foreground">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
