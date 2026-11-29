import Link from "next/link";
import { SocialIcon } from "@/components/ui/icons";
import { profile } from "@/lib/content";
import { NAV_LINKS } from "./nav-links";

/** Year of the last build; cached so the page stays fully static. */
async function BuildYear() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="no-print border-t border-border">
      <div className="container pb-8 pt-14">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-serif text-lg font-semibold">{profile.name}</p>
            <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-muted-foreground">
              {profile.role} in {profile.location}. {profile.headline}
            </p>
          </div>
          <div>
            <p className="mb-3 font-mono text-small uppercase tracking-widest text-muted-foreground">Site</p>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 font-mono text-small uppercase tracking-widest text-muted-foreground">Connect</p>
            <ul>
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target={s.icon === "mail" ? undefined : "_blank"}
                    rel={s.icon === "mail" ? undefined : "noopener noreferrer"}
                    className="flex min-h-10 items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <SocialIcon icon={s.icon} size={16} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 text-xs text-muted-foreground">
          © <BuildYear /> {profile.name}.
        </p>
      </div>
    </footer>
  );
}
