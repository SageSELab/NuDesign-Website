# NuDesign Builders — Website

Marketing website for **NuDesign Builders**, a Central Florida design/build firm.
Built with [Astro](https://astro.build/): fast, static, accessible (WCAG 2.1 AA),
and responsive across desktop, tablet, and mobile.

**Live site:** https://sageselab.github.io/NuDesign-Website/

## Develop

```bash
npm install
npm run dev        # local dev server (respects the /NuDesign-Website base path)
npm run build      # static build → ./dist
npm run preview    # serve the production build locally
```

## Project structure

```
src/
├─ pages/         # one file per route (mirrors the sitemap)
├─ layouts/       # BaseLayout (SEO, skip-link, header/footer)
├─ components/    # Header, Footer, Hero, Gallery, ContactForm, Photo, …
├─ data/          # site config + nav (site.ts) and page content (content.ts)
├─ lib/url.ts     # base-path helper for GitHub Pages subpath hosting
└─ styles/        # tokens.css (design system) + global.css
public/images/    # real project photos, team headshots, brand assets
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages automatically.

Because the site is hosted at a **project subpath** (`/NuDesign-Website/`),
`astro.config.mjs` sets `base: '/NuDesign-Website'` and all internal links/images
go through `src/lib/url.ts` (`u()`). If you move to a **custom domain** (served at
the root), set `base: '/'` and update `site` in `astro.config.mjs`.

## To do before public launch

- **Contact form** submits to nowhere yet (client-side validation + a simulated
  success message). Wire `src/components/ContactForm.astro`'s `<form action>` to a
  real endpoint (Formspree, Netlify Forms, an API, …).
- Review dated content (team bios, phone, awards) with the client — sourced from the
  previous site.
- Swap the placeholder video (`VideoEmbed`) for a real captioned video + `.vtt`.
