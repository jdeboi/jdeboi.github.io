# jdeboi.com

Portfolio site for Jenna deBoisblanc, built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `master`.

## Develop

```sh
nvm use          # Node version from .nvmrc
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Content

- **Projects:** `src/content/projects/<slug>/index.md`, with that project's images in the same folder. Reference images relatively (`![alt](./photo.jpg)`); they're resized and converted at build time. Front matter is validated by `src/content.config.ts`:

  ```yaml
  title: Boscoyo
  summary: One line for the page description and link previews
  date: 2025-12-01
  order: 10           # position in the projects grid, lower first
  cover: ./thumb.jpg  # grid thumbnail + social preview image
  coverAlt: Projection of cypress trees
  categories: [installation, light]   # grid filters
  tags: [javascript]
  client: Optional
  status: published   # published | unlisted (page, not in grid) | archived (not built)
  ```

  The page lives at `/projects/<slug>/`. Video embeds are plain `<iframe>`s; CSS sizes them to 16:9.
- **Courses:** `src/content/courses/<slug>/index.md`; the student projects listed on each course page live in its front matter under `projects:`.
- **About / Teaching intro:** `src/pages/about.astro`, `src/pages/teaching/index.astro`.
- **Home sketch:** p5.js files in `public/sketches/home/`.
- **Files served as-is** (animated GIFs, videos, PDFs): `public/`, e.g. `public/media/x.gif` → `/media/x.gif`.
- **Nav, social links, email:** `src/site.ts`.

Old Jekyll URLs such as `/projects/2019/bleed.html` redirect to the new ones; the map is `src/legacy-redirects.json`.
