/**
 * Loads every file in content/ and validates it at build time.
 * If a JSON file has a missing or wrong field, `npm run build` stops with a message
 * naming the file and the field, so a typo can never ship silently.
 */
import { z } from "zod";
import certificationsJson from "@/content/certifications.json";
import educationJson from "@/content/education.json";
import experienceJson from "@/content/experience.json";
import leadershipJson from "@/content/leadership.json";
import profileJson from "@/content/profile.json";
import projectsJson from "@/content/projects.json";
import publicationsJson from "@/content/publications.json";
import skillsJson from "@/content/skills.json";
import {
  certificationSchema,
  educationSchema,
  experienceSchema,
  leadershipSchema,
  profileSchema,
  projectSchema,
  publicationSchema,
  skillGroupSchema,
} from "./schema";

function load<T extends z.ZodType>(file: string, schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`content/${file} is invalid:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const profile = load("profile.json", profileSchema, profileJson);
export const projects = load("projects.json", z.array(projectSchema), projectsJson).sort(
  (a, b) => a.order - b.order,
);
export const experience = load("experience.json", z.array(experienceSchema), experienceJson);
export const skills = load("skills.json", z.array(skillGroupSchema), skillsJson);
export const education = load("education.json", z.array(educationSchema), educationJson);
export const publications = load("publications.json", z.array(publicationSchema), publicationsJson);
export const certifications = load("certifications.json", z.array(certificationSchema), certificationsJson);
export const leadership = load("leadership.json", z.array(leadershipSchema), leadershipJson);

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export type { Certification, Education, Experience, Leadership, Profile, Project, Publication, SkillGroup } from "./schema";
