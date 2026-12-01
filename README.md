# Mason Cunningham — Portfolio

Personal portfolio for marketing & business analytics work, built with **React 19, Next.js (App Router) and TypeScript** and statically exported to GitHub Pages.

Live: https://mec3202-hue.github.io

## Structure

```
app/            layout (metadata, fonts), page, global styles
components/     presentational + client components (Nav, Projects, Carousel, Collapsible, Reveal…)
data/content.ts all site copy as typed data — edit here to add a project or skill
public/         project deliverables (dashboards, workbooks, PDFs, SQL, images)
```

Highlights: typed content model, filterable project grid, accessible carousels and disclosure panels
(ARIA states, keyboard arrows), IntersectionObserver scroll reveal, `prefers-reduced-motion` support,
and a CI pipeline that lints, type-checks and builds on every push.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Deploy

`.github/workflows/deploy.yml` builds and publishes `out/` on every push to `main`.
In the repository's **Settings → Pages**, set **Source** to **GitHub Actions** (one-time).
