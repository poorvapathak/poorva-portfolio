import { DownloadIcon } from "lucide-react";
import { Button3D } from "@/components/ui/button-3d";
import { SocialIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { profile } from "@/lib/content";

export function Contact() {
  return (
    <Section
      id="contact"
      label="Contact"
      title="Get in touch."
      intro={`${profile.availability}. The fastest way to reach me is email.`}
    >
      <Reveal className="md:ml-[calc(10rem+2.5rem)] lg:ml-[calc(10rem+4rem)]">
        <ul className="-mx-3 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.url}
                target={s.icon === "mail" ? undefined : "_blank"}
                rel={s.icon === "mail" ? undefined : "noopener noreferrer"}
                className="group flex min-h-11 items-center gap-3 rounded-sm px-3 py-3 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="text-muted-foreground transition-colors group-hover:text-primary">
                  <SocialIcon icon={s.icon} />
                </span>
                <span className="font-medium">{s.label}</span>
                <span className="truncate text-small text-muted-foreground">{s.handle}</span>
                {s.icon !== "mail" && <span className="sr-only">(opens in new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Button3D href={profile.resume.file} download={profile.resume.downloadName}>
            Download resume (PDF) <DownloadIcon size={17} aria-hidden />
          </Button3D>
        </div>
      </Reveal>
    </Section>
  );
}
