import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  certifications,
  education,
  experience,
  leadership,
  profile,
  projects,
  publications,
  skills,
} from "@/lib/content";

const publicFile = (src: string) => existsSync(join(process.cwd(), "public", src));

describe("content/*.json", () => {
  it("loads and validates every content file", () => {
    expect(profile.name).toBe("Poorva Pathak");
    expect(projects.length).toBeGreaterThanOrEqual(5);
    expect(experience.length).toBeGreaterThanOrEqual(4);
    expect(skills.length).toBeGreaterThan(0);
    expect(education.length).toBeGreaterThan(0);
    expect(publications.length).toBeGreaterThan(0);
    expect(certifications.length).toBeGreaterThan(0);
    expect(leadership.length).toBeGreaterThan(0);
  });

  it("gives every project a unique slug", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("returns projects sorted by order", () => {
    const orders = projects.map((p) => p.order);
    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it("points every project image at a real file in public/", () => {
    for (const p of projects) expect(publicFile(p.image.src), p.image.src).toBe(true);
  });

  it("points the resume and photo at real files in public/", () => {
    expect(publicFile(profile.resume.file)).toBe(true);
    if (profile.photo) expect(publicFile(profile.photo.src)).toBe(true);
  });

  it("lists the current job first", () => {
    expect(experience[0].end).toBeNull();
  });
});
