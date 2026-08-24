# Nikhil Singh — Portfolio

Personal portfolio of **Nikhil Singh**, a Software Engineer focused on **DevOps,
Backend, Cloud Platform & Distributed Systems**.

Live build → GitHub Pages as **L0W-LIGHT.github.io**.

> Positioning: *I build backend systems, automate infrastructure, and explore
> reliable ways to operate software.* This is an engineer's portfolio, not a
> frontend showcase.

---

## Tech stack

- **React** + **TypeScript**
- **Vite** (build tool)
- **react-router-dom** (client-side routing)
- Vanilla **CSS** with design tokens (no UI framework)
- Inline SVG icons (no icon library)
- Google Fonts: Inter + JetBrains Mono (with system fallbacks)

No backend, database, auth, CMS or server-side rendering — this is a fully
static site.

### Routing choice

The site uses **hash-based routing** (`/#/projects/taskflow`) so that direct
navigation and page refreshes work reliably when deployed statically on
GitHub Pages without any server redirect configuration.

## Project layout

```
public/
└── assets/
    └── Nikhil_Singh_Resume.pdf   ← your actual resume (the download target)

src/
├── components/    # reusable UI (Navbar, Footer, cards, diagram, icons)
├── sections/      # homepage sections (Hero, Experience, Projects, ...)
├── pages/         # HomePage, ProjectPage, NotFound
├── data/          # ALL content lives here, separate from UI
│   ├── site.ts             # name, email, links, resume path
│   ├── projects.ts         # every project + its detail content
│   ├── experience.ts
│   ├── skills.ts
│   ├── hackathons.ts
│   └── currentlyBuilding.ts
├── lib/           # helpers (anchor/scroll)
└── styles/        # global.css (design tokens + all styles)
```

**Content is stored as structured TypeScript data**, not hardcoded in
components. To edit the site, change the files in `src/data/` — no component
changes required.

## Local development

Requires **Node.js 18+** (Vite 7).

```bash
npm install        # install dependencies
npm run dev        # start dev server
```

Open the printed local URL.

## Production build

```bash
npm run build      # type-check (tsc) then bundle into dist/
npm run preview    # preview the production build locally
```

`npm run build` outputs the finished static site to `dist/`.

## Deploy to GitHub Pages

This repository (`L0W-LIGHT.github.io`) is configured to build and deploy via
GitHub Actions (`.github/workflows/deploy.yml`).

**One-time setup (in GitHub repo → Settings → Pages):**
- **Source:** `GitHub Actions`

The workflow runs on every push to `main`:

1. Checks out the repo
2. Sets up Node (with npm cache)
3. Type-checks, installs deps, builds (`dist/`)
4. Uploads the build as a Pages artifact
5. Deploys to **https://L0W-LIGHT.github.io**

`vite.config.ts` uses `base: "./"`, so the site serves correctly at the repo
root (no `/portfolio/` prefix).

### Manual deploy (if you ever skip GitHub Actions)

```bash
npm run build
# push the contents of dist/ to the gh-pages branch configured in Pages settings
```

## Resume

The resume PDF lives at **`public/assets/Nikhil_Singh_Resume.pdf`** and is
copied verbatim into `dist/assets/` at build time. To update it, replace that
file with the latest PDF (keep the same filename).

> The download links take the user to this PDF. To change it later, just swap
> the file — no code changes needed.

## Keeping content up to date

- **Email / LinkedIn / GitHub / name** → `src/data/site.ts`
- **Projects & project detail pages** → `src/data/projects.ts`
- **Job experience** → `src/data/experience.ts`
- **Currently building** → `src/data/currentlyBuilding.ts`
- **Technical stack / skills** → `src/data/skills.ts`
- **Hackathons / achievements** → `src/data/hackathons.ts`
- **Education / certifications** → `src/data/education.ts`

Each project in `src/data/projects.ts` supports:

```ts
{
  id: "taskflow",            // slug used in /#/projects/<id>
  title, subtitle, category,
  status, priority,          // 1 = featured, 2 = highlighted, 3 = standard
  technologies,              // tags
  shortDescription,
  description,               // overview paragraphs
  whyIBuiltIt,
  howItWorks?,               // numbered steps
  highlights,
  architecture?,             //   flow diagram (steps + branches)
  benchmark?,                // verified metrics only
  githubUrl?,                // set to the real repo, or leave undefined
  sourceNote?,              // e.g. "Source available on request"
  achievement?
}
```

### Credibility rule

Performance numbers, test counts and other metrics are only shown when they
are included in the resume/repo and marked under a **"Measured / verified"**
block. When a project's source isn't public, the site shows **"Source
available on request"** instead of a fake GitHub link.

## Checks

```bash
npm run typecheck   # TypeScript type-checking only
```

## SEO / hosting files

- `public/favicon.svg` — site icon
- `public/robots.txt` — allows crawling, links the sitemap
- `public/sitemap.xml` — root URL
- `index.html` — title, meta description, Open Graph, canonical URL