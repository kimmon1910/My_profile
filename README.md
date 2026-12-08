# Napat Boonsej — Portfolio

A minimalist, responsive portfolio for Napat Boonsej (Kimmon), built with React, TypeScript, and Vite.

**Status:** Complete and published on GitHub Pages

**Live site:** [kimmon1910.github.io/My_profile](https://kimmon1910.github.io/My_profile/)

The portfolio features selected UX/UI, data, and testing projects, professional experience, education, skills, activities, and contact information. Project images are stored locally in `public/images/`.

## Run locally

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Deployment

GitHub Actions automatically builds and deploys the site to GitHub Pages when changes are pushed to `main`. The workflow is defined in `.github/workflows/deploy.yml`.

## Project structure

- `src/data/portfolio.ts` — portfolio content
- `src/App.tsx` and `src/styles.css` — application and responsive design
- `public/images/` — portfolio images
