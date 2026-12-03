# Landon & Co. — website

The website for **Landon & Co.** (L&Co), an architecture and interiors studio.
It's a Next.js site with a built-in content dashboard (Sanity Studio) at
`/admin`, where the studio edits projects, the Studio page, contact details
and which projects appear on the homepage.

## Pages

| Page            | Address              |
| --------------- | -------------------- |
| Home            | `/`                  |
| Projects        | `/projects`          |
| Project detail  | `/projects/[slug]`   |
| Services        | `/services`          |
| Process         | `/process`           |
| Studio          | `/studio`            |
| Contact         | `/contact`           |
| Privacy / Terms | `/privacy`, `/terms` |
| Dashboard       | `/admin`             |

## Tech stack

- **Next.js 16** (App Router, Cache Components, Turbopack) with **React 19** and TypeScript
- **Tailwind CSS 4**, shadcn/ui and Base UI components, Geist font
- **Sanity** for content, embedded at `/admin` via `next-sanity`, with live Preview (draft mode)
- **Vitest** + Testing Library for tests
- **pnpm** as the package manager

> This Next.js version has breaking changes from older releases. Check the
> guides in `node_modules/next/dist/docs/` before changing framework code.

## Getting started

Requires Node 20+ and pnpm.

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev
```

Open <http://localhost:3000> for the site and <http://localhost:3000/admin>
for the dashboard.

### Environment variables

| Variable                        | What it's for                                                     |
| ------------------------------- | ----------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project. **Leave empty to run the site from local files.** |
| `NEXT_PUBLIC_SANITY_DATASET`    | Sanity dataset (usually `production`).                            |
| `SANITY_API_WRITE_TOKEN`        | Editor token. Only needed for `pnpm import:content`.              |
| `SANITY_API_READ_TOKEN`         | Viewer token for the dashboard's live Preview.                    |

Never commit tokens; `.env*` files other than `.env.example` are gitignored.

## Where content comes from

All pages read content through one place, `src/content/index.ts`:

- **With a Sanity project ID set**, content comes from Sanity
  (`src/content/sanity.ts`). Published edits show up on the site within
  about 30 seconds.
- **Without one**, the site falls back to the local files in
  `docs/content/projects.json` and `public/images/`
  (`src/content/local-source.ts`). Handy for working offline.

Fixed page copy (headings, intros, FAQ, legal text) lives in `src/copy/`,
not in the CMS.

## Scripts

| Command               | What it does                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`            | Start the dev server.                                                                                         |
| `pnpm build`          | Production build.                                                                                             |
| `pnpm start`          | Serve the production build.                                                                                   |
| `pnpm lint`           | ESLint.                                                                                                       |
| `pnpm format`         | Prettier (with the Tailwind class-sorting plugin).                                                            |
| `pnpm test`           | Run the Vitest suite. Tests never reach Sanity; they use the local content.                                   |
| `pnpm images`         | Rebuild `public/images/` as graded WebP from the design files in `assets/design/`, then the OG images.        |
| `pnpm og`             | Rebuild only the link-preview images in `public/og/`.                                                         |
| `pnpm import:content` | Fill Sanity with the local content and images. Safe to re-run; discards unpublished edits to those documents. |
| `pnpm typegen`        | Regenerate `schema.json` and `sanity.types.ts` after changing the Sanity schema.                              |

`assets/` (raw design files) isn't in git, so `pnpm images` only works on a
machine that has it. The generated `public/images/` and `public/og/` are
committed.

## Project layout

```
src/
  app/(site)/        site pages
  app/admin/         the Sanity dashboard route
  app/api/draft-mode live Preview on/off
  brand/             design tokens
  components/
    site/            shared pieces (nav, footer, cards, section headers…)
    sections/        page-specific sections, one folder per page
    ui/              shadcn/ui primitives
  content/           content source switch (Sanity or local files)
  copy/              fixed page copy
  lib/               small logic helpers
  sanity/            schema, dashboard structure, queries, Preview setup
  proxy.ts           returns a real 404 for unknown project addresses
scripts/             image, OG and content-import scripts
docs/content/        local content and case-study source
tests/               Vitest tests, mirroring src/
sanity.config.ts     dashboard configuration
```

## Known gaps

- The enquiry form validates on both browser and server but doesn't deliver
  messages yet (`src/app/(site)/contact/actions.ts`, `TODO(delivery)`).
