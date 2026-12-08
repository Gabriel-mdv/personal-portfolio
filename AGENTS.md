# Codex implementation guide

## Purpose

This repository publishes Jean Gabriel Mpuhwezimana's portfolio at `https://gabriel-mdv.github.io/personal-portfolio/`. Treat `main` as the deployment branch and make portfolio changes on a review branch or pull request unless the owner explicitly asks otherwise.

## Stack and deployment

- React, TypeScript, Vite and Tailwind CSS.
- Keep the Vite base path as `/personal-portfolio/`; links to public assets must work under that path.
- Preserve `.github/workflows/deploy.yml`, `package-lock.json`, and the GitHub Pages workflow unless a change is necessary and reviewed.
- Use `npm ci` with the committed lockfile. Verify with `npm run typecheck`, `npm run lint`, and `npm run build`.

## Content and assets

- Keep valid existing public assets, especially `public/avatar.png` and `public/files/log_normalization_mttd_mttr.pdf`.
- The public résumé is `public/files/jean_gabriel_mpuhwezimana_cv.pdf`; do not publish private phone numbers or email addresses without the owner's explicit approval.
- Keep claims precise. Distinguish completed deployments, pilots, research, prototypes, proposed work and controlled experiment results. Do not invent publication URLs, clinical validation, partnerships or metrics.
- Place portfolio content in `src/content/profile.ts`. Explain each project's problem, contribution, technology and current status.
- Retain the professional dark visual system, inclusive language, visible keyboard focus states, semantic headings, useful image alt text and responsive layouts.

## Changes and review

- Prefer focused edits over replacing unrelated files. Do not delete components or assets merely because the current page does not import them.
- For accessibility, preserve the skip link, focus styles, labelled controls and announced project-filter count.
- For SEO, keep the document title, description, canonical URL, Open Graph metadata and Person JSON-LD accurate.
- Test navigation, résumé links and project filtering under the `/personal-portfolio/` base path at desktop and mobile viewport widths before opening a pull request.
- Do not merge or deploy without the owner's review.
