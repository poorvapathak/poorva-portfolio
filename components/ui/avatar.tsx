import Image from "next/image";
import type { Profile } from "@/lib/content";

/**
 * Her photo if profile.json has one, otherwise an animated placeholder:
 * initials on paper with small "data points" orbiting around them.
 */
export function Avatar({ profile }: { profile: Profile }) {
  return (
    <div className="relative aspect-square w-44 overflow-hidden rounded-full bg-card shadow-[0_20px_50px_-20px_oklch(var(--shadow-color)/0.5)] ring-1 ring-border sm:w-52 md:w-56 lg:w-64">
      {profile.photo ? (
        <Image
          src={profile.photo.src}
          alt={profile.photo.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 16rem, 14rem"
          className="object-cover"
        />
      ) : (
        <AvatarPlaceholder initials={profile.initials} />
      )}
    </div>
  );
}

function AvatarPlaceholder({ initials }: { initials: string }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label={`${initials} monogram`}>
      <defs>
        <radialGradient id="av-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="var(--background)" />
          <stop offset="100%" stopColor="var(--muted)" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#av-glow)" />
      {/* faint grid, like chart paper */}
      <g stroke="var(--border)" strokeWidth="1">
        {[40, 80, 120, 160].map((v) => (
          <g key={v}>
            <line x1={v} y1="0" x2={v} y2="200" />
            <line x1="0" y1={v} x2="200" y2={v} />
          </g>
        ))}
      </g>
      {/* rising bars behind the monogram */}
      <g fill="var(--primary)" opacity="0.12">
        <rect x="46" y="120" width="18" height="40" rx="2" />
        <rect x="72" y="100" width="18" height="60" rx="2" />
        <rect x="98" y="82" width="18" height="78" rx="2" />
        <rect x="124" y="64" width="18" height="96" rx="2" />
      </g>
      <g style={{ transformOrigin: "100px 100px", animation: "orbit 18s linear infinite" }}>
        <circle cx="100" cy="100" r="74" fill="none" stroke="var(--border)" strokeDasharray="2 6" />
        <circle cx="174" cy="100" r="5" fill="var(--accent)" />
        <circle cx="26" cy="100" r="3.5" fill="var(--primary)" />
      </g>
      <g style={{ transformOrigin: "100px 100px", animation: "orbit 28s linear infinite reverse" }}>
        <circle cx="100" cy="44" r="3" fill="var(--primary)" opacity="0.7" />
        <circle cx="100" cy="156" r="2.5" fill="var(--accent)" opacity="0.8" />
      </g>
      <text
        x="100"
        y="114"
        textAnchor="middle"
        fontFamily="var(--font-besley), serif"
        fontWeight="700"
        fontSize="54"
        fill="var(--foreground)"
        style={{ animation: "floaty 5s ease-in-out infinite" }}
      >
        {initials}
      </text>
    </svg>
  );
}
