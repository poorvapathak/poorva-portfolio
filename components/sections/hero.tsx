import { ArrowRightIcon, DownloadIcon } from "lucide-react";
import { HeroBackdrop } from "@/components/three/hero-backdrop";
import { Avatar } from "@/components/ui/avatar";
import { Button3D } from "@/components/ui/button-3d";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-10 md:pt-16 lg:pb-28" aria-labelledby="hero-name">
      <HeroBackdrop />
      <div className="container relative grid items-start gap-y-10 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-x-16">
        <Avatar profile={profile} />

        <div className="md:pt-8">
          <p className="mb-5 font-mono text-small uppercase tracking-widest text-muted-foreground">{profile.role}</p>
          <h1 id="hero-name" className="mb-8 max-w-[18ch] text-display font-semibold leading-[0.98]">
            {profile.name}.
          </h1>
          {profile.hero.lead.map((p, i) => (
            <p key={i} className="mb-6 max-w-[52ch] text-lg leading-relaxed md:text-xl">
              {p}
            </p>
          ))}
          <p className="mb-10 max-w-[52ch] text-base leading-relaxed text-muted-foreground">{profile.hero.note}</p>

          <div className="flex flex-wrap gap-x-5 gap-y-6">
            <Button3D href="/#work">
              See my work <ArrowRightIcon size={17} aria-hidden />
            </Button3D>
            <Button3D href={profile.resume.file} download={profile.resume.downloadName} variant="paper">
              Download resume <DownloadIcon size={17} aria-hidden />
            </Button3D>
          </div>
        </div>
      </div>

      <dl className="container relative mt-16 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-24 lg:grid-cols-4">
        {profile.stats.map((s) => (
          <div key={s.label} className="flex flex-col border-t border-border pt-4">
            <dt className="order-2 mt-1 text-sm leading-snug text-muted-foreground">{s.label}</dt>
            <dd className="order-1 font-mono text-2xl font-medium tracking-tight md:text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
