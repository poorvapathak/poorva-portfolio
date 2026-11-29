import type { CSSProperties, ReactNode } from "react";
import type { Experience } from "@/lib/content";

/**
 * Small animated illustrations, one per role. They show the *shape* of the work (matching, funnels, pipelines,
 * dashboards); every number in them comes from the role's own metrics. Animations live in globals.css under
 * "Experience visuals": they pause while a role is collapsed and are off for prefers-reduced-motion.
 */

type Kind = NonNullable<Experience["visual"]>;

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure aria-hidden className="xv overflow-hidden rounded-lg border border-border bg-background/70 shadow-sm">
      <figcaption className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="size-2 rounded-full bg-destructive/60" />
        <span className="size-2 rounded-full bg-accent/70" />
        <span className="size-2 rounded-full bg-success/70" />
        <span className="ml-2 truncate font-mono text-[0.7rem] text-muted-foreground">{title}</span>
      </figcaption>
      <svg viewBox="0 0 320 196" className="block w-full p-3 font-mono" role="presentation">
        {children}
      </svg>
    </figure>
  );
}

/* Sciative: our SKUs matched to competitor listings, and accuracy climbing to ~97%. */
function Matching() {
  const ours = ["SKU 1042", "SKU 2210", "SKU 3187", "SKU 4405"];
  const theirs = ["Amazon", "Flipkart", "Croma", "Vijay Sales"];
  const pairs = [1, 0, 3, 2];
  const y = (i: number) => 6 + i * 38;
  return (
    <Frame title="auto-match-audit.xlsx">
      {ours.map((label, i) => (
        <g key={label}>
          <rect x="2" y={y(i)} width="100" height="26" rx="6" className="fill-card stroke-border" />
          <text x="52" y={y(i) + 17} textAnchor="middle" fontSize="10" className="fill-foreground">
            {label}
          </text>
        </g>
      ))}
      {theirs.map((label, i) => (
        <g key={label}>
          <rect x="218" y={y(i)} width="100" height="26" rx="6" className="fill-card stroke-border" />
          <text x="268" y={y(i) + 17} textAnchor="middle" fontSize="10" className="fill-foreground">
            {label}
          </text>
        </g>
      ))}
      {pairs.map((to, from) => {
        const y1 = y(from) + 13;
        const y2 = y(to) + 13;
        return (
          <g key={from}>
            <path
              d={`M102 ${y1} C160 ${y1}, 160 ${y2}, 218 ${y2}`}
              pathLength={1}
              fill="none"
              strokeWidth="1.5"
              className="xv-draw stroke-primary"
              style={delay(from * 0.45)}
            />
            <g className="xv-pop" style={delay(from * 0.45 + 0.9)}>
              <circle cx="160" cy={(y1 + y2) / 2} r="7" className="fill-success" />
              <path
                d={`M156.5 ${(y1 + y2) / 2} l2.5 2.5 l4.5 -5`}
                fill="none"
                strokeWidth="1.6"
                strokeLinecap="round"
                className="stroke-background"
              />
            </g>
          </g>
        );
      })}
      <text x="2" y="172" fontSize="10" className="fill-muted-foreground">
        matching accuracy
      </text>
      <text x="318" y="172" fontSize="11" textAnchor="end" fontWeight="600" className="fill-accent">
        ~97%
      </text>
      <rect x="2" y="180" width="316" height="8" rx="4" className="fill-muted" />
      <rect x="2" y="180" width="316" height="8" rx="4" className="xv-grow fill-accent" />
    </Frame>
  );
}

/* Workik: a freemium-to-paid funnel fed by tracked events, with the main drop-off flagged. */
function Funnel() {
  const stages: Array<[string, number]> = [
    ["Signup", 1],
    ["Opened IDE", 0.76],
    ["Used AI assist", 0.52],
    ["Upgraded", 0.2],
  ];
  return (
    <Frame title="posthog / free-to-paid funnel">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx="98" cy="8" r="3" className="xv-stream fill-accent" style={delay(i * 0.4)} />
      ))}
      <text x="0" y="11" fontSize="9" className="fill-muted-foreground">
        30+ events
      </text>
      {stages.map(([label, share], i) => {
        const yy = 26 + i * 32;
        return (
          <g key={label}>
            <text x="0" y={yy + 15} fontSize="10" className="fill-foreground">
              {label}
            </text>
            <rect x="98" y={yy} width="220" height="22" rx="4" className="fill-muted" />
            <rect
              x="98"
              y={yy}
              width={220 * share}
              height="22"
              rx="4"
              className="xv-bar fill-primary"
              style={{ ...delay(i * 0.3), opacity: 1 - i * 0.16 }}
            />
          </g>
        );
      })}
      <circle cx={98 + 220 * 0.52} cy="101" r="5" className="xv-ping fill-accent" />
      <circle cx={98 + 220 * 0.52} cy="101" r="3.5" className="fill-accent" />
      <text x="0" y="168" fontSize="10" fontWeight="600" className="fill-accent">
        ~35% of drop-offs:
      </text>
      <text x="0" y="184" fontSize="10" className="fill-muted-foreground">
        AI misread the user&apos;s context
      </text>
    </Frame>
  );
}

/* Analytica: raw company data flowing through validation, cleaning and dedupe into LLM matching. */
function Pipeline() {
  const nodes = [
    ["raw", "{ }"],
    ["validate", "✓"],
    ["clean", "~"],
    ["dedupe", "="],
    ["LLM match", "AI"],
  ];
  const cx = (i: number) => 22 + i * 69;
  return (
    <Frame title="sales-intel / pipeline.py">
      <line x1={cx(0)} y1="54" x2={cx(4)} y2="54" strokeWidth="2" strokeDasharray="3 4" className="stroke-border" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={cx(0)} cy="54" r="4" className="xv-travel fill-accent" style={delay(i * 1.35)} />
      ))}
      {nodes.map(([label, glyph], i) => (
        <g key={label}>
          <circle cx={cx(i)} cy="54" r="19" className="xv-ring fill-none stroke-primary" style={delay(i * 0.8)} />
          <circle cx={cx(i)} cy="54" r="17" className="fill-card stroke-primary" strokeWidth="1.5" />
          <text x={cx(i)} y="58" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-primary">
            {glyph}
          </text>
          <text x={cx(i)} y="92" textAnchor="middle" fontSize="9" className="fill-muted-foreground">
            {label}
          </text>
        </g>
      ))}
      <text x="2" y="128" fontSize="10" className="fill-muted-foreground">
        docs → MVP → first clients
      </text>
      {[0, 1, 2].map((i) => (
        <g key={i} className="xv-pop" style={delay(1 + i * 0.5)}>
          <rect x={2 + i * 106} y="140" width="100" height="40" rx="8" className="fill-primary" />
          <text x={52 + i * 106} y="165" textAnchor="middle" fontSize="11" className="fill-primary-foreground">
            client {i + 1}
          </text>
        </g>
      ))}
    </Frame>
  );
}

/* Ozibook: the campaign KPI dashboard, with bars bobbing like live data. */
function Dashboard() {
  const tiles = [
    ["reply rate", "↑ ~25%"],
    ["leads", "5,000+"],
    ["saved", "10+ h/wk"],
  ];
  const bars = [0.55, 0.8, 0.45, 0.95, 0.65, 0.75, 0.5, 0.88];
  return (
    <Frame title="campaign-kpis · google sheets">
      {tiles.map(([label, value], i) => (
        <g key={label} className="xv-float" style={delay(i * 0.6)}>
          <rect x={2 + i * 106} y="2" width="100" height="48" rx="8" className="fill-card stroke-border" />
          <text x={12 + i * 106} y="20" fontSize="9" className="fill-muted-foreground">
            {label}
          </text>
          <text x={12 + i * 106} y="40" fontSize="13" fontWeight="600" className={i === 0 ? "fill-accent" : "fill-foreground"}>
            {value}
          </text>
        </g>
      ))}
      <line x1="2" y1="186" x2="190" y2="186" className="stroke-border" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={8 + i * 23}
          y={186 - 110 * h}
          width="15"
          height={110 * h}
          rx="3"
          className="xv-bob fill-primary"
          style={{ animationDelay: `${i * 0.22}s`, animationDuration: `${2.2 + (i % 3) * 0.5}s`, opacity: 0.55 + h * 0.45 }}
        />
      ))}
      <rect x="204" y="66" width="114" height="120" rx="8" className="fill-card stroke-border" />
      <text x="214" y="84" fontSize="9" className="fill-muted-foreground">
        replies / week
      </text>
      <path
        d="M214 166 L232 158 L248 162 L264 140 L280 146 L296 118 L310 104"
        pathLength={1}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="xv-draw stroke-accent"
      />
      <circle cx="310" cy="104" r="3.5" className="xv-pop fill-accent" style={delay(1.2)} />
    </Frame>
  );
}

const VISUALS: Record<Kind, () => ReactNode> = {
  matching: Matching,
  funnel: Funnel,
  pipeline: Pipeline,
  dashboard: Dashboard,
};

export function ExperienceVisual({ kind }: { kind: Kind }) {
  const Visual = VISUALS[kind];
  return <Visual />;
}
