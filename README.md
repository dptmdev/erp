# E-Commerce & ERP — Study Notes

A fast, mobile-friendly static website of exam notes for the E-Commerce & ERP
syllabus. Built with [Astro](https://astro.build) — it ships almost no
JavaScript, so it loads instantly and reads beautifully on phone and desktop.

## Features

- 📚 All 12 syllabus units (modules 5 & 6 are the combined "Four C's" unit).
- 🌙 Minimal **dark / light mode** that remembers your choice and respects your
  system setting (no flash on load).
- 📱 **Mobile-first**: no horizontal scrolling, slide-in menu, fluid text. Wide
  tables scroll inside their own box instead of breaking the page.
- 🖥️ **Desktop reading column** capped at ~70 characters so text never stretches.
- 🎨 Small, clean **SVG diagrams** for the tricky concepts (Internet/Intranet/
  Extranet, EDI flow, B2x matrix, supply chain, encryption, ERP modules, card
  payment, the Four C's).
- ⚡ A one-page **Quick Revision Sheet** for the night before the exam.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:4321
```

Other commands:

```bash
npm run build    # build the static site into dist/
npm run preview  # preview the built site locally
```

## Deploy on Render (static site, from GitHub)

1. **Push this `study-site` folder to a GitHub repo.** The simplest setup is to
   make *this folder* the repository root (so `package.json` sits at the top of
   the repo). For example:

   ```bash
   cd study-site
   git init
   git add .
   git commit -m "E-Commerce & ERP study site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

2. In the [Render dashboard](https://dashboard.render.com): **New → Static Site**,
   then connect this repository.

3. Use these settings:

   | Setting | Value |
   | --- | --- |
   | **Build Command** | `npm install && npm run build` |
   | **Publish Directory** | `dist` |
   | **Root Directory** | *(leave blank if this folder is the repo root — see note)* |

4. Click **Create Static Site**. Render builds it and gives you a free
   `https://<name>.onrender.com` URL. Every push to `main` auto-deploys.

> **Note on Root Directory.** If instead you push the *whole* `erp` folder (with
> the PDFs and notes) as the repo, set **Root Directory** to `study-site` so
> Render builds from the right place.

> A `render.yaml` blueprint is also included — only useful if this folder is the
> repo root. With it you can do **New → Blueprint** instead of filling the form.

## Project structure

```
src/
  components/
    diagrams/        SVG concept diagrams (one per file)
    Callout.astro    key-point / exam-tip / remember boxes
    Figure.astro     captioned wrapper for diagrams
    Sidebar.astro    module navigation
  content/
    modules/         the notes — one .mdx file per syllabus module
    config.ts        content schema (title, order, lectures, summary)
  layouts/
    BaseLayout.astro app shell: head, theme toggle, sidebar, mobile drawer
    ModuleLayout.astro  module header + prev/next navigation
  pages/
    index.astro      home page
    quick-revision.astro
    404.astro
    modules/[...slug].astro   renders each module
  styles/global.css  design tokens + all styling (light & dark)
```

## Editing the notes

Each module is a Markdown/MDX file in `src/content/modules/`. Edit the text,
save, and the dev server reloads. To add a new module, copy an existing `.mdx`
file, change the front-matter (`order`, `moduleLabel`, `lectures`, `title`,
`summary`), and it appears in the navigation automatically.
