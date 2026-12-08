# Napat Boonsej — Portfolio

A responsive React and TypeScript portfolio built from the publicly accessible [Google Sites portfolio](https://sites.google.com/view/napat-boonsej-port-folio/home).

## Run locally

```bash
npm install
npm run dev
```

Run `npm run build` to create the production bundle in `dist/`.

## Publish on GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` deploys the site
when changes are pushed to `main`. In the repository's **Settings → Pages**,
set the build and deployment source to **GitHub Actions**. The expected public
URL is <https://kimmon1910.github.io/My_profile/>.

## Source inventory

The site source includes About, Activities, Experience, Work Experience, five UX/UI project pages, and four data/testing project pages. Text and project details are transcribed from those pages; the profile lists a Computer Science degree from Thammasat University, a Business Analyst internship at Protoss Technology, and the skills shown in the About page. Only the public email address is used for contact.

Following the owner's clarification, the course project is presented under the name **Web TU RAWC**, using the description and image from its linked detail page. No certificate document was present in the accessible pages. Workshop and activity entries are included where described by the source.

Original content images retrieved from Google Sites are stored under `public/images/`. `public/images/source-manifest.json` maps source pages to their local image files. No images failed retrieval. The portfolio uses original images rather than substitute stock imagery.

## Project structure

- `src/data/portfolio.ts` — verified portfolio content and source-page links
- `src/App.tsx` and `src/styles.css` — accessible single-page interface and responsive design
- `public/images/` — locally stored source images
