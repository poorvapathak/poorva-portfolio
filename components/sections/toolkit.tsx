import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { skills } from "@/lib/content";

export function Toolkit() {
  return (
    <Section
      id="toolkit"
      label="Toolkit"
      title="What I work with."
      intro="SQL and Python first, then whatever the question needs: a dashboard, a pipeline, a model or a requirements doc."
    >
      <Reveal>
        <div className="border-b border-border">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-x-8 gap-y-2 border-t border-border py-4 md:grid-cols-[12rem_1fr]">
              <div className="font-serif font-semibold">{s.group}</div>
              <ul className="flex flex-wrap gap-x-2 gap-y-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3 py-0.5 text-sm transition-colors hover:border-primary hover:text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
