<div align="center">

# Poorva Pathak

**Data & Product Analyst · Mumbai, India**

*I turn messy data into product decisions.*

<!-- LIVE_URL: replace with the Vercel link once deployed -->
**Live site:** _coming soon_ &nbsp;·&nbsp;
[LinkedIn](https://www.linkedin.com/in/poorva-pathak/) &nbsp;·&nbsp;
[GitHub](https://github.com/poorvapathak) &nbsp;·&nbsp;
[Email](mailto:pathakpoorva16@gmail.com) &nbsp;·&nbsp;
[Resume (PDF)](public/resume/Poorva_Pathak_Resume.pdf)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-r187-000000?logo=threedotjs&logoColor=white)

</div>

---

## About me

I'm a **Junior Product Analyst at Sciative Solutions** and an AI & Data Science engineer by training (B.E., VESIT, Mumbai).
I write SQL, build dashboards and data pipelines, and work with design and engineering teams to find what's broken,
why users drop off, and where the business is leaving value on the table.

I'm looking for **Data Analyst** and **Product Analyst** roles.

| | |
|---|---|
| **~97%** | product-matching accuracy reached at Sciative, helped by my recommendations |
| **2 days** | to take a new website feature from research to launch |
| **93.5%** | accuracy in my peer-reviewed RAG research paper |
| **8.53** | CGPA, B.E. Artificial Intelligence & Data Science |

## Experience

| Role | Company | When |
|---|---|---|
| Jr. Product Analyst | Sciative Solutions | Aug 2026 – present |
| Technical Product Analyst Intern | Workik | Apr – Jul 2026 |
| Product Engineering Intern (Full-Stack AI) | Analytica Soft Tech | Jan – Apr 2026 |
| Data Analyst Intern | Ozibook | Jun – Sep 2025 |

The full story, with what I did and what came of it, is on the site and in the resume.

## Selected projects

| Project | What it answers | Stack |
|---|---|---|
| [YouTube Trends Business Analytics](https://github.com/poorvapathak/YouTube-Global-Trends-Analysis) | What makes a video trend across categories and regions? EDA and time series on 52K+ records from 20+ datasets. | Python, Pandas, Matplotlib, Seaborn |
| [Doctor Event Attendance Prediction](https://github.com/poorvapathak/Doctor_Survey) | Which doctors will attend a seminar, and when should it be held? A Random Forest model on shift and activity data. | Python, Scikit-learn, Pandas |
| [Google CSE LinkedIn Lead Extractor](https://github.com/poorvapathak/Google-CSE-LinkedIn-Lead-Extractor) | From a job title and a city to a clean lead list in one run. | Python, Google Custom Search API, Regex |
| [Named Entity Recognition for Hindi](https://github.com/poorvapathak/Named-Entity-Recognition-for-Hindi) | Spotting names, places and organisations in Hindi text with an HMM and Viterbi decoding. | Python, NLP, HMM |
| [ReaDle Reading App](https://github.com/poorvapathak/ReaDle_Amazon_Kindle_Clone) | A Kindle-inspired reading app. | Flutter, Dart, Firebase |

## Toolkit

- **Analysis & BI:** SQL, Python (Pandas, NumPy), Advanced Excel, Power BI, Google Sheets, EDA, statistical analysis, KPI reporting
- **Product analytics:** PostHog, Google Analytics, user journeys, funnels, feature adoption, friction analysis
- **Product & business:** PRDs, BRDs, user stories, acceptance criteria, functional QA, UAT, competitive analysis
- **Data:** MySQL, PostgreSQL, MongoDB, data pipelines, validation and de-duplication
- **ML & AI:** Scikit-learn, Random Forest, NLP, RAG, LLM integration

---

## About this website

A fast, accessible personal site with a warm editorial look and a small interactive 3D hero.

**What's on it**

- **Home:** hero with a cursor-reactive 3D scene, about, experience timeline, selected work, toolkit, publication,
  leadership and contact
- **`/projects/<slug>`:** a page for every project, generated from JSON
- **`/resume`:** the resume on the web, plus a PDF download
- A custom 404 page, sitemap, `robots.txt`, favicon and social-share images for every page

**How it's built**

- **Next.js 16** (App Router, static generation) with **React 19** and **TypeScript**
- **Tailwind CSS v4** with colour tokens for light and dark themes (`next-themes`)
- **three.js** through `@react-three/fiber`: loaded only after the page is interactive, paused when the tab is
  hidden, and switched off for `prefers-reduced-motion`
- **All content is JSON**, validated with **Zod** at build time: a missing or misspelled field stops the build
  with a message naming the file and the field
- **Vitest** content tests, ESLint, and a single `npm run check` that runs everything

**Design:** beige paper (`#f9f8d4`) and near-black ink in light mode, navy and warm off-white in dark mode.
Besley for headings, Piazzolla for body text, Martian Mono for labels and numbers. Motion stays light: flowing
lines that follow the cursor, a floating 3D bar chart, raised 3D buttons, and project covers that tilt toward
the mouse.

## Run it locally

Needs Node 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # tests + types + lint + production build
```

## Update the content

Every piece of text, every project, link and image comes from the JSON files in [`content/`](content/). You never
have to touch a component to update the site. [`content/README.md`](content/README.md) explains how to:

- add a project (one object in `content/projects.json` adds the home-page row **and** its own page)
- update experience, skills, education and certifications
- add a profile photo (`public/assets/profile/`)
- replace the resume PDF (`public/resume/Poorva_Pathak_Resume.pdf`)

## Project layout

```
app/                 pages: home, /resume, /projects/[slug], 404, sitemap, robots, icon, social image
components/
  layout/            navbar, footer, theme toggle
  sections/          one file per home-page section
  ui/                shared pieces: Section, Button3D, TiltCard, CoverImage, Avatar, Reveal
  three/             the hero's WebGL scene (lazy-loaded)
content/             all site content as JSON
lib/                 content loading and validation (schema.ts, content.ts), small helpers
public/assets/       project covers and profile photo
public/resume/       the downloadable resume PDF
tests/               content tests (Vitest)
```

## Deploy

Import the GitHub repo on [Vercel](https://vercel.com/new). No settings are needed. Then put the final URL in
`content/profile.json` → `seo.siteUrl` and in the **Live site** link at the top of this README.

---

<div align="center">

Designed and built by Poorva Pathak · © 2026

</div>
