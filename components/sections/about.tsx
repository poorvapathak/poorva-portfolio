import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { education, profile } from "@/lib/content";

export function About() {
  return (
    <Section id="about" label="Background" title="About me.">
      <div className="grid gap-x-16 gap-y-14 md:grid-cols-[1.5fr_1fr]">
        <Reveal className="max-w-[65ch] space-y-6">
          {profile.about.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed">
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <dl className="border-t border-border pt-6">
            {profile.about.facts.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-b border-border/60 py-3 last:border-b-0"
              >
                <dt className="font-mono text-small uppercase tracking-wider text-muted-foreground">{f.label}</dt>
                <dd className="text-right text-sm leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal className="mt-20">
        <h3 className="mb-6 font-mono text-small uppercase tracking-widest text-muted-foreground">Education</h3>
        <ul className="grid gap-x-10 md:grid-cols-2">
          {education.map((e) => (
            <li key={`${e.institution}-${e.credential}`} className="border-t border-border py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="font-serif text-lg font-semibold leading-snug">{e.credential}</p>
                <span className="font-mono text-small text-muted-foreground">{e.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{e.institution}</p>
              {e.score && <p className="mt-2 font-mono text-sm">{e.score}</p>}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
