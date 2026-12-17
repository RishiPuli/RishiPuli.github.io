# Deployment & Maintenance Guide

## Current Production Setup

- **Repository:** `https://github.com/RishiPuli/RishiPuli.github.io`
- **Live URL:** `https://rishipuli.github.io`
- **Hosting:** GitHub Pages (zero-cost static HTTPS hosting, no local machine required)
- **Live Branch:** `gh-pages` (built static bundle from `dist/`)
- **Source Branch:** `main` (Astro + TypeScript + Tailwind + React source)

## Enabling Automated GitHub Actions CI/CD

During initial autonomous deployment, the local `gh` OAuth token had `repo`, `read:org`, and `gist` scopes without the `workflow` scope, so GitHub rejected pushing `.github/workflows/deploy.yml` from CLI.

To switch from manual/scripted `gh-pages` pushes to automated CI/CD on every push to `main`:

1. Grant the `workflow` scope once (or add the workflow file directly in the GitHub web UI):
   ```bash
   gh auth refresh -s workflow
   ```
2. Copy the prepared workflow template into `.github/workflows/deploy.yml`:
   ```bash
   mkdir -p .github/workflows
   cp docs/github-actions-deploy.yml .github/workflows/deploy.yml
   git add .github/workflows/deploy.yml
   git commit -m "ci: enable GitHub Actions Pages workflow"
   git push origin main
   ```
3. In **GitHub → Repository Settings → Pages**, set **Source** to **GitHub Actions**.

## Routine Content Updates

- **Update Resume PDF:** Replace `public/resume.pdf` (or edit `src/pages/resume-print.astro` and re-export to PDF).
- **Add / Edit a Project Case Study:** Add or edit a Markdown file in `src/content/projects/` (validated by Zod in `src/content/config.ts`) and optionally update `src/data/architecture.ts`.
- **Update Certifications / Experience / Skills:** Edit `src/data/certifications.ts`, `src/data/experience.ts`, or `src/data/skills.ts`.
