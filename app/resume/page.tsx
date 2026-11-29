import { DownloadIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button3D } from "@/components/ui/button-3d";
import { certifications, education, experience, profile, projects, publications, skills } from "@/lib/content";
import { formatRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.role}.`,
};

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 border-b border-border pb-2 text-h2 font-bold">{children}</h2>;
}

export default function ResumePage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="mx-auto max-w-3xl">
        <header className="mb-14">
          <h1 className="text-h1 font-bold">{profile.name}</h1>
          <p className="mt-2 text-xl font-semibold text-primary">{profile.role}</p>
          <p className="mt-5 max-w-prose leading-relaxed">{profile.hero.lead.join(" ")}</p>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <span className="text-muted-foreground">{profile.location}</span>
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target={s.icon === "mail" ? undefined : "_blank"}
                rel={s.icon === "mail" ? undefined : "noopener noreferrer"}
                className="prose-link"
              >
                {s.handle}
              </a>
            ))}
          </p>
          <div className="no-print mt-8">
            <Button3D href={profile.resume.file} download={profile.resume.downloadName}>
              Download PDF <DownloadIcon size={17} aria-hidden />
            </Button3D>
          </div>
        </header>

        <section className="mb-14">
          <Heading>Experience</Heading>
          <div className="space-y-10">
            {experience.map((job) => (
              <article key={`${job.company}-${job.start}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-h3 font-semibold text-primary">{job.company}</h3>
                  <span className="font-mono text-sm text-muted-foreground">{formatRange(job.start, job.end)}</span>
                </div>
                <p className="font-semibold">
                  {job.role}
                  {job.location && <span className="text-sm font-normal text-muted-foreground"> · {job.location}</span>}
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
                  {job.bullets.map((b) => (
                    <li key={b.lead}>
                      <strong className="font-semibold">{b.lead}:</strong> {b.text}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <Heading>Skills</Heading>
          <div>
            {skills.map((s) => (
              <div key={s.group} className="grid gap-x-8 gap-y-0.5 border-t border-border py-3 md:grid-cols-[10rem_1fr]">
                <div className="font-semibold">{s.group}</div>
                <div>{s.items.join(", ")}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <Heading>Projects</Heading>
          <ul className="space-y-5">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="font-serif text-lg font-semibold hover:text-primary">
                  {p.title}
                </Link>
                <span className="text-sm text-muted-foreground"> · {p.stack.slice(0, 4).join(", ")}</span>
                <p className="mt-1 leading-relaxed">{p.summary}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14">
          <Heading>Education</Heading>
          <ul className="space-y-4">
            {education.map((e) => (
              <li key={`${e.institution}-${e.credential}`} className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span>
                  <span className="font-semibold">{e.credential}</span>
                  <span className="text-muted-foreground">, {e.institution}</span>
                  {e.score && <span className="block font-mono text-sm">{e.score}</span>}
                </span>
                <span className="font-mono text-sm text-muted-foreground">{e.period}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14">
          <Heading>Publication & certifications</Heading>
          {publications.map((p) => (
            <div key={p.title} className="mb-6">
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm text-muted-foreground">
                {p.status} · {p.venueShort} {p.year}
              </p>
              <p className="mt-1">{p.highlights.join(" ")}</p>
            </div>
          ))}
          <p>{certifications.map((c) => `${c.name} (${c.issuer})`).join(" · ")}</p>
        </section>
      </div>
    </div>
  );
}
