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
| `SANITY_REVALIDATE_SECRET`      | Shared secret for the publish webhook (same value in Sanity).     |
| `CLOUDFLARE_ZONE_ID`            | Cloudflare zone of the live domain. Optional; skips the purge.    |
| `CLOUDFLARE_API_TOKEN`          | Cloudflare token with only "Zone · Cache Purge". Optional.        |

Never commit tokens; `.env*` files other than `.env.example` are gitignored.

## Where content comes from

All pages read content through one place, `src/content/index.ts`:

- **With a Sanity project ID set**, content comes from Sanity
  (`src/content/sanity.ts`). Publishing in Sanity sends a webhook to
  `/api/revalidate`, which refreshes the site and clears Cloudflare within
  seconds (see [Publishing and the CDN](#publishing-and-the-cdn)).
- **Without one**, the site falls back to the local files in
  `docs/content/projects.json` and `public/images/`
  (`src/content/local-source.ts`). Handy for working offline.

Fixed page copy (headings, intros, FAQ, legal text) lives in `src/copy/`,
not in the CMS.

## Publishing and the CDN

The site runs on Vercel with Cloudflare in front. Every page is
pre-rendered and saved; Cloudflare serves the saved copies.

**When an editor publishes in Sanity:**

1. Sanity sends a signed webhook to `/api/revalidate`.
2. The site drops every saved page built from Sanity content, so the next
   visitor gets a fresh page (never the old one once more).
3. The site clears Cloudflare (`src/lib/cloudflare-purge.ts`).

A new or edited post is live everywhere within seconds. The one-day
`cacheLife` in `next.config.ts` is only a safety net in case a webhook is
lost. If the Cloudflare clear fails, the webhook answers 502 and Sanity
retries it.

### One-time setup

**Vercel** (Project → Settings → Environment Variables, _Production_ only, so
preview deployments never clear the live cache):

- `SANITY_REVALIDATE_SECRET`: a long random string (also goes into Sanity).
- `CLOUDFLARE_ZONE_ID`: from the domain's Overview page in Cloudflare.
- `CLOUDFLARE_API_TOKEN`: Cloudflare → My Profile → API Tokens → Create
  custom token, permission _Zone · Cache Purge · Purge_, limited to this
  domain only.

Redeploy after adding them.

**Cloudflare**

- DNS: the site's records point at the value Vercel shows under
  Domains, with the proxy (orange cloud) on.
- SSL/TLS mode: **Full (strict)**. "Flexible" causes a redirect loop.
- Caching → Cache Rules, in this order:
  1. **Bypass cache** when the path starts with `/admin`, `/api` or
     `/.well-known/`, _or_ the cookie contains `__prerender_bypass`
     (the dashboard's draft preview). Drafts must never be cached.
  2. **Eligible for cache** for everything else except paths starting with
     `/_next/`. Edge TTL: _Ignore cache-control header, use 1 day_ (Vercel
     strips its own CDN timing before the response reaches Cloudflare, so
     Cloudflare can't rely on it; publishing clears Cloudflare anyway).
     Browser TTL: respect origin. Status code TTL: no caching for 404 and
     5xx. Keep the query string in the cache key (the default): page
     navigations use `?_rsc=…` to tell page data apart from HTML.

**Sanity** (sanity.io/manage → this project → API):

- Webhooks → Create: URL `https://<live domain>/api/revalidate`, dataset
  `production`, trigger on create, update and delete, drafts **off**,
  method POST, secret = `SANITY_REVALIDATE_SECRET`.
- CORS origins → add `https://<live domain>` (and the `*.vercel.app`
  address) so the dashboard preview and live updates connect.

**After each deploy**, Cloudflare is cleared automatically by
`.github/workflows/purge-cloudflare.yml`. A deploy changes the site's script
files, and Cloudflare would otherwise keep serving pages that point at the
old ones. It runs when Vercel reports a successful Production deploy to
GitHub (preview deploys are ignored), so the repo must be on GitHub and
connected to Vercel. Setup: GitHub repo → Settings → Secrets and variables
→ Actions → add `CLOUDFLARE_ZONE_ID` and `CLOUDFLARE_API_TOKEN` (the same
values as on Vercel). Each run shows under the Actions tab; it can also be
run by hand there ("Clear Cloudflare after deploy" → Run workflow). A deploy
made without GitHub (Vercel's command line) isn't covered: run it by hand.

**Check it works:** publish a small edit, then look at the webhook's attempt
log in Sanity (expect 200 with `"cloudflare":"purged"`), and reload the page
twice: the response header `cf-cache-status` should read `HIT`.

### Known limits

- Vercel recommends connecting directly where possible. Behind Cloudflare,
  Vercel's Bot Protection rules don't apply, and its firewall sees
  Cloudflare's addresses rather than visitors'.
- A brand-new project's page can show 404 for up to a minute (the project
  list check in `src/content/sanity-slugs.ts`); the 404 isn't cached, so it
  clears on its own.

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
