# malvindersingh.com

Personal portfolio site for Malvinder Singh Dhawan — Next.js 16 (App Router) + TypeScript +
Tailwind CSS v4. No Vite anywhere in the toolchain.

## Stack

- **Framework:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS v4 (class-based dark mode via `next-themes`)
- **Content:** Type-safe local data (`src/content/*`) for technologies, projects, and
  experience; the blog is fetched at request time from a headless WordPress instance
- **Testing:** Jest + React Testing Library
- **Linting/formatting:** ESLint (flat config) + Prettier
- **Git hooks:** Husky + lint-staged

## Getting started

This project is pinned to Node 22 via `.nvmrc`.

```bash
nvm use
npm install
cp .env.example .env.local   # fill in values as needed, see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                                      | What it does                     |
| ------------------------------------------- | -------------------------------- |
| `npm run dev`                               | Start the dev server (Turbopack) |
| `npm run build`                             | Production build                 |
| `npm start`                                 | Run the production build         |
| `npm run lint` / `lint:fix`                 | ESLint                           |
| `npm run format` / `format:check`           | Prettier                         |
| `npm run typecheck`                         | `tsc --noEmit`                   |
| `npm test` / `test:watch` / `test:coverage` | Jest                             |

A pre-commit hook runs `lint-staged` (ESLint + Prettier on staged files); a pre-push hook
runs `typecheck` and the full test suite.

## Environment variables

See `.env.example` for the full list. Nothing here is required to run the site locally —
each integration degrades gracefully when unconfigured (the blog shows an empty state, the
contact form returns a clear "not configured" message instead of failing silently).

| Variable                                                        | Purpose                                                                                 |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                          | Canonical site URL, used in metadata, sitemap, RSS, JSON-LD                             |
| `NEXT_PUBLIC_WORDPRESS_URL`                                     | Base URL of the headless WordPress instance (default `https://blog.malvindersingh.com`) |
| `RESEND_API_KEY`                                                | [Resend](https://resend.com) API key that powers the `/contact` form                    |
| `CONTACT_TO_EMAIL`                                              | Where contact form submissions are delivered                                            |
| `CONTACT_FROM_EMAIL`                                            | Verified sending address in Resend                                                      |
| `NEXT_PUBLIC_ENABLE_PLAUSIBLE` / `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional, opt-in Plausible analytics                                                    |

## Editing content

Everything editorial lives in `src/content/`, fully typed:

- **`site.ts`** — name, title, description, keywords, nav, social links, and
  `profileImage` (set to a path like `/profile.jpg` once a photo file exists in `public/`;
  until then, an initials placeholder is shown everywhere an avatar appears).
- **`technologies.ts`** — the Backend/Frontend hierarchy. Add, remove, reorder, or nest
  `TechNode` entries and the routes, breadcrumbs, and static params under
  `/technologies/...` update automatically (see `src/app/technologies/[...slug]/page.tsx`).
- **`projects.ts`** / **`experience.ts`** — project write-ups and employment history.
  `stack` tags on both automatically link to the matching `/technologies/...` page when a
  name matches (see `findTechPathByName` in `src/lib/technologies.ts`).
- **`about.ts`** — profile bio paragraphs and education entries.

## SEO

- Global defaults live in `src/content/site.ts`; every route calls `buildMetadata()`
  (`src/lib/seo.ts`) and can override `title`, `description`, `path`, `image`, `noIndex`,
  or `keywords` for that page.
- `src/app/sitemap.ts` and `src/app/robots.ts` are generated from the same content sources
  (including a best-effort fetch of blog posts).
- `src/app/opengraph-image.tsx` is the site-wide default OG image;
  `src/app/blog/[slug]/opengraph-image.tsx` generates a per-post title card. A post's real
  featured image is used instead when WordPress provides one.
- JSON-LD (`Person`, `BreadcrumbList`, `BlogPosting`) is added via `jsonLdScriptProps` in
  `src/lib/seo.ts`.

## Blog (headless WordPress)

`src/lib/wordpress.ts` talks to the standard WP REST API
(`{NEXT_PUBLIC_WORDPRESS_URL}/wp-json/wp/v2/posts`) with hourly ISR revalidation. No auth
is required for public posts. Until `blog.malvindersingh.com` exists and has content, the
blog index shows an empty state and the RSS feed (`/blog/feed.xml`) is simply empty —
nothing breaks or needs configuring in the meantime.

## Contact form

`src/app/contact/actions.ts` is a Server Action that validates input with Zod and sends
mail via Resend. Without `RESEND_API_KEY` / `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` set,
submissions return a message pointing visitors to email you directly instead of failing
silently — set those three env vars (and verify a sending domain in Resend) to go live.

## Known items

- `npm audit` reports advisories in `sharp`/`postcss` bundled _inside_ `next` itself (not a
  direct dependency choice here) — this is the latest published Next.js 16 release; there's
  nothing to upgrade to yet.
- The profile photo is a placeholder (initials) until a real image file is added to
  `public/` and `siteConfig.profileImage` is pointed at it.

## Deployment

Built for Vercel (zero-config) but nothing here is Vercel-specific beyond that assumption —
self-hosting via `next build && next start` also supports ISR and ships the same routes.
