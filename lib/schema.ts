import { z } from "zod";

/** "2026-08" style month. */
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use "YYYY-MM", e.g. "2026-08"');
/** A path to a file inside public/, starting with "/". */
const publicPath = z.string().startsWith("/", 'Paths start with "/" and are relative to public/');
const url = z.url();

const image = z.object({ src: publicPath, alt: z.string().min(1) });

export const profileSchema = z.object({
  name: z.string(),
  initials: z.string().max(3),
  role: z.string(),
  headline: z.string(),
  location: z.string(),
  email: z.email(),
  availability: z.string(),
  photo: image.nullable(),
  resume: z.object({ file: publicPath, downloadName: z.string() }),
  socials: z.array(
    z.object({
      label: z.string(),
      handle: z.string(),
      url: z.string(),
      icon: z.enum(["github", "linkedin", "mail"]),
    }),
  ),
  hero: z.object({ lead: z.array(z.string()).min(1), note: z.string() }),
  stats: z.array(z.object({ value: z.string(), label: z.string() })),
  about: z.object({
    paragraphs: z.array(z.string()).min(1),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
  }),
  seo: z.object({ title: z.string(), description: z.string(), siteUrl: url }),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug must be lowercase-with-dashes"),
  order: z.number().int(),
  featured: z.boolean().default(true),
  title: z.string(),
  insight: z.string(),
  summary: z.string(),
  type: z.string(),
  stack: z.array(z.string()).min(1),
  links: z.object({ github: url.optional(), demo: url.optional() }),
  image,
  highlights: z.array(z.string()).default([]),
});

/** A headline number shown as an animated KPI card, e.g. { prefix: "~", value: 97, suffix: "%" }. */
const metricSchema = z.object({
  value: z.number().nonnegative(),
  decimals: z.number().int().min(0).max(2).default(0),
  prefix: z.string().default(""),
  suffix: z.string().default(""),
  label: z.string().min(1),
});

export const experienceSchema = z.object({
  company: z.string(),
  companyNote: z.string().optional(),
  /** The company's own website; the company name links to it. */
  website: url.optional(),
  role: z.string(),
  type: z.enum(["Full-time", "Internship", "Part-time", "Contract"]).optional(),
  start: month,
  end: month.nullable(),
  location: z.string().optional(),
  summary: z.string(),
  metrics: z.array(metricSchema).max(4).default([]),
  /** Which small animated illustration sits beside the role's details. */
  visual: z.enum(["matching", "funnel", "pipeline", "dashboard"]).optional(),
  bullets: z.array(z.object({ lead: z.string(), text: z.string() })).min(1),
  tags: z.array(z.string()).default([]),
});

export const skillGroupSchema = z.object({ group: z.string(), items: z.array(z.string()).min(1) });

export const educationSchema = z.object({
  institution: z.string(),
  credential: z.string(),
  period: z.string(),
  score: z.string().optional(),
});

export const publicationSchema = z.object({
  title: z.string(),
  venue: z.string(),
  venueShort: z.string(),
  year: z.number().int(),
  status: z.string(),
  url: url.nullable(),
  highlights: z.array(z.string()),
});

export const certificationSchema = z.object({
  name: z.string(),
  issuer: z.string(),
  url: url.nullable(),
});

export const leadershipSchema = z.object({
  org: z.string(),
  role: z.string(),
  kind: z.enum(["Leadership", "Volunteering"]),
  start: month,
  end: month,
  bullets: z.array(z.string()).min(1),
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Leadership = z.infer<typeof leadershipSchema>;
