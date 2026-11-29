# Editing the site's content

Everything you read on the site comes from the JSON files in this folder. You never need to touch the code
to change text, add a project or swap a picture.

| File | What it controls |
|---|---|
| `profile.json` | Name, headline, intro, stats, About section, contact links, photo, resume file, SEO |
| `projects.json` | The project list on the home page **and** each `/projects/<slug>` page |
| `experience.json` | Jobs and internships (newest first) |
| `skills.json` | The toolkit grid |
| `education.json` | Education list |
| `publications.json` | Papers |
| `certifications.json` | Certificates |
| `leadership.json` | Leadership and volunteering |

## Experience cards

Each job in `experience.json` becomes a card that opens on click. Besides `role`, dates, `summary`, `bullets` and
`tags`, a job can have:

- `website`: the company's site; the company name links to it (opens in a new tab). Leave it out for no link.
- `metrics`: up to 4 headline numbers shown as animated count-up cards, e.g.
  `{ "prefix": "~", "value": 97, "suffix": "%", "label": "product-matching accuracy" }`.
- `visual`: one small animated illustration: `"matching"`, `"funnel"`, `"pipeline"` or `"dashboard"`.
- `type`: `"Full-time"`, `"Internship"`, `"Part-time"` or `"Contract"`; optional.

## Add a project

1. Put a cover image in `public/assets/projects/` (PNG, JPG, WebP or SVG; about 1600×1000 works well).
2. Copy one object in `projects.json`, paste it at the end of the array, and change the values:

```json
{
  "slug": "sales-dashboard",
  "order": 6,
  "featured": true,
  "title": "Sales Dashboard",
  "insight": "One sentence that says what you found",
  "summary": "Two sentences on what you did and why it mattered.",
  "type": "Power BI · Dashboard",
  "stack": ["Power BI", "SQL"],
  "links": { "github": "https://github.com/poorvapathak/your-repo" },
  "image": { "src": "/assets/projects/sales-dashboard.png", "alt": "What the image shows" },
  "highlights": ["Point one", "Point two"]
}
```

- `slug`: lowercase words joined by dashes. It becomes the page address `/projects/sales-dashboard`.
- `order`: position in the list (1 is first).
- `featured`: `false` hides it from the home page but keeps its page.
- `links.demo` is optional, for a live link (Tableau Public, a deployed app, a Kaggle notebook).

## Add your photo

Put the photo in `public/assets/profile/` (for example `photo.jpg`, square works best), then in `profile.json` set:

```json
"photo": { "src": "/assets/profile/photo.jpg", "alt": "Poorva Pathak" }
```

Set it back to `null` to show the animated placeholder.

## Update the resume

Replace `public/resume/Poorva_Pathak_Resume.pdf` with the new PDF, keeping the same file name.

## Check your changes

Run `npm run check`. If a JSON file has a typo or a missing field, it tells you the file and the field.
