# Puli Rishi Kamal — Engineering Portfolio

Static-first engineering portfolio built with **Astro**, **TypeScript**, **Tailwind CSS**, and **React** islands, deployed automatically to **GitHub Pages** (`https://rishipuli.github.io`).

## Architecture & Content Separation

- `src/content/projects/*.md` — Zod-validated Markdown case studies (`autodev`, `medintel`, `interview-ai`, `agritech`)
- `src/data/*.ts` — Typed profile, skills, virtual internships, certifications, achievements, architecture graphs, and build-time GitHub contribution data
- `src/components/` — Interactive React islands (`CommandPalette`, `ArchitectureDiagram`, `ProjectExplorer`, `ViewModeToggle`, `ThemeToggle`, `GithubContributions`, `CopyEmailButton`) and Astro layout partials
- `public/resume.pdf` — Public-safe downloadable resume PDF
- `.github/workflows/deploy.yml` — Automated CI/CD deployment to GitHub Pages on push to `main`

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run build
npm run preview
```

## Updating Content

- **Replace Resume:** Overwrite `public/resume.pdf` (or re-render `/resume-print` to PDF).
- **Add / Edit a Project:** Add or update a `.md` file in `src/content/projects/` (validated by `src/content/config.ts`) and optionally add its node graph in `src/data/architecture.ts`.
- **Update Certifications / Experience / Skills:** Edit `src/data/certifications.ts`, `src/data/experience.ts`, or `src/data/skills.ts`.
