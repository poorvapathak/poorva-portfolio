import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { CoverImage } from "@/components/ui/cover-image";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TiltCard } from "@/components/ui/tilt-card";
import { featuredProjects } from "@/lib/content";

export function SelectedWork() {
  return (
    <Section
      id="work"
      label="Selected work"
      title="Projects I've built."
      intro="Analysis, models and tools, each one starting from a question worth answering."
    >
      <ol className="border-b border-border">
        {featuredProjects.map((project, i) => (
          <li key={project.slug}>
            <Reveal>
              <Link
                href={`/projects/${project.slug}`}
                className="group -mx-4 grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-6 border-t border-border px-4 py-8 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:-mx-6 md:grid-cols-[5.5rem_1fr_minmax(0,22rem)] md:gap-x-8 md:px-6"
              >
                <span className="pt-1 font-mono text-small tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="mb-2 flex items-start gap-2 text-h3 font-semibold leading-tight transition-colors group-hover:text-primary">
                    {project.title}
                    <ArrowUpRightIcon
                      size={18}
                      aria-hidden
                      className="mt-1 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mb-3 max-w-[60ch] font-serif italic leading-snug">{project.insight}</p>
                  <p className="max-w-[60ch] leading-relaxed text-muted-foreground">{project.summary}</p>
                  <p className="mt-4 font-mono text-small uppercase tracking-wider text-muted-foreground">{project.type}</p>
                </div>
                <TiltCard className="col-span-2 rounded-lg md:col-span-1">
                  <CoverImage src={project.image.src} alt={project.image.alt} />
                </TiltCard>
              </Link>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
