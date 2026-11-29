import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { leadership } from "@/lib/content";
import { formatRange } from "@/lib/utils";

export function LeadershipSection() {
  return (
    <Section id="leadership" label="Beyond work" title="Leadership & volunteering.">
      <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
        {leadership.map((item, i) => (
          <li key={item.org}>
            <Reveal delay={i * 90} className="h-full border-t border-border pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {item.kind} · {formatRange(item.start, item.end)}
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold leading-snug">{item.org}</h3>
              <p className="text-sm text-primary">{item.role}</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
