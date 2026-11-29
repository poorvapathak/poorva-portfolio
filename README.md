# Poorva Pathak — Portfolio

Personal portfolio of Poorva Pathak, Data & Product Analyst. Built with Next.js 16, React 19, Tailwind CSS v4
and a small three.js hero scene.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # tests + types + lint + production build
```

Node 22 or newer.

## Change the content

All text, projects, links and images come from JSON files in [`content/`](content/). You never edit components to
update the site. See [`content/README.md`](content/README.md) for how to:

- add a project (one object in `content/projects.json` adds the home-page row **and** its own page)
- add a profile photo (`public/assets/profile/`)
- replace the resume PDF (`public/resume/Poorva_Pathak_Resume.pdf`)

Every JSON file is checked when the site builds; a missing or misspelled field stops the build with a message
naming the file and the field.

## Project layout

```
app/                 pages: home, /resume, /projects/[slug], 404, sitemap, robots, icon, social image
components/
  layout/            navbar, footer, theme toggle
  sections/          one file per home-page section
  ui/                shared pieces: Section, Button3D, TiltCard, CoverImage, Avatar, Reveal
  three/             the hero's WebGL scene (lazy-loaded)
content/             all site content as JSON
lib/                 content loading + validation (schema.ts, content.ts), small helpers
public/assets/       project covers and profile photo
public/resume/       the downloadable resume PDF
tests/               content tests (vitest)
```

## Design

Warm editorial look: beige paper (`#f9f8d4`) with near-black ink in light mode, navy with warm off-white in
dark mode. Besley for headings, Piazzolla for body text, Martian Mono for labels and numbers. Colour tokens
live in `app/globals.css`.

Motion stays light: the hero's flowing lines react to the cursor, a small 3D chart floats beside the name,
buttons are raised 3D keys, and project covers tilt toward the mouse. All of it switches off for
`prefers-reduced-motion`, and three.js only loads after the page is interactive.

## Deploy

Import the GitHub repo on [Vercel](https://vercel.com/new); no settings needed. Then set the final URL in
`content/profile.json` → `seo.siteUrl`.
