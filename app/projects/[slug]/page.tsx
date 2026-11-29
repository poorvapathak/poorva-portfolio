import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button3D } from "@/components/ui/button-3d";
import { CoverImage } from "@/components/ui/cover-image";
import { GithubIcon } from "@/components/ui/icons";
import { getProject, profile, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

/** One page per entry in content/projects.json, built at build time. */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    // A page's openGraph replaces the root one, so repeat the shared fields. The covers are SVG,
    // which social sites don't render, so previews use the site-wide PNG card.
    openGraph: {
      type: "article",
      siteName: profile.name,
      url: `/projects/${project.slug}`,
      title: project.title,
      description: project.summary,
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="container max-w-4xl py-12 md:py-20">
      <Link
        href="/#work"
        className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeftIcon size={16} aria-hidden /> All projects
      </Link>

      <p className="mb-4 font-mono text-small uppercase tracking-widest text-muted-foreground">{project.type}</p>
      <h1 className="mb-4 text-h1 font-semibold leading-tight">{project.title}</h1>
      <p className="mb-10 max-w-[52ch] font-serif text-xl italic leading-snug text-muted-foreground md:text-2xl">
        {project.insight}
      </p>

      <CoverImage
        src={project.image.src}
        alt={project.image.alt}
        priority
        sizes="(min-width: 1024px) 56rem, 100vw"
        className="mb-12 shadow-[0_24px_60px_-28px_oklch(var(--shadow-color)/0.55)]"
      />

      <div className="grid gap-x-14 gap-y-10 md:grid-cols-[1.6fr_1fr]">
        <div className="max-w-[65ch]">
          <p className="mb-8 text-lg leading-relaxed">{project.summary}</p>
          {project.highlights.length > 0 && (
            <>
              <h2 className="mb-4 font-mono text-small font-normal uppercase tracking-widest text-muted-foreground">
                What I did
              </h2>
              <ul className="list-disc space-y-2.5 pl-5 marker:text-accent">
                {project.highlights.map((h) => (
                  <li key={h} className="leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="space-y-8">
          <div>
            <h2 className="mb-3 font-mono text-small font-normal uppercase tracking-widest text-muted-foreground">Stack</h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-border px-3 py-0.5 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-5">
            {project.links.github && (
              <Button3D href={project.links.github}>
                <GithubIcon size={17} /> View code on GitHub
              </Button3D>
            )}
            {project.links.demo && (
              <Button3D href={project.links.demo} variant="paper">
                Live demo <ExternalLinkIcon size={16} aria-hidden />
              </Button3D>
            )}
          </div>
        </aside>
      </div>

      {next && next.slug !== slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 border-t border-border pt-8"
        >
          <span>
            <span className="block font-mono text-small uppercase tracking-widest text-muted-foreground">Next project</span>
            <span className="mt-1 block font-serif text-h3 font-semibold transition-colors group-hover:text-primary">
              {next.title}
            </span>
          </span>
          <ArrowRightIcon size={22} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
}
