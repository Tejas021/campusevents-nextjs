# CampusEvents

Reference app for the Next.js module: a club events board. Two parts:

- `api/` Express + Mongoose + JWT + bcrypt REST API (the "backend you already have").
- `web/` Next.js 16.5.1 (App Router, Cache Components, TypeScript, Tailwind) that calls the API **from the server only**.

Differences between the old tutorials, SPEC.md and the installed Next.js are in [DEVIATIONS.md](DEVIATIONS.md).

## Prerequisites

- Node 20.9 or newer (built and tested on Node 22)
- Docker (for MongoDB, or for the full compose stack)

## Run locally

```bash
# 1. MongoDB
docker run -d --name campus-mongo -p 27017:27017 mongo:7

# 2. API on :4000
cd api
npm install
npm run seed        # 20 events + 2 users (wipes the campusevents database)
npm start

# 3. Web on :3000 (new terminal)
cd web
npm install
cp .env.example .env.local
npm run dev         # http://localhost:3000
```

Production-style run of the web app: `npm run build && npm start` (this runs the standalone server).

Environment variables

| Where | Name | Default | Notes |
|---|---|---|---|
| api | `MONGO_URL` | `mongodb://127.0.0.1:27017/campusevents` | |
| api | `JWT_SECRET` | `dev-secret-change-me` | signs the tokens |
| api | `PORT` | `4000` | |
| web | `API_URL` | `http://localhost:4000` | server-side only. Anything prefixed `NEXT_PUBLIC_` would be sent to the browser; this is not |
| web | `JWT_SECRET` | `dev-secret-change-me` | must equal the api value; the web app verifies the cookie with it (day 2+) |
| web | `SITE_URL` | `http://localhost:3000` | used by `sitemap.xml` / `robots.txt` (day 3) |

## Run with Docker Compose (day 3)

```bash
docker compose up --build
docker compose exec api npm run seed     # once, in another terminal
# web http://localhost:3000   api http://localhost:4000
```

The web image builds with `next build` (it needs internet for the Geist font and `npm ci`). Stop with `docker compose down`.

## Seed users

| Email | Password |
|---|---|
| alice@college.edu | password123 |
| bob@college.edu | password123 |

## Tests (day 3)

Needs MongoDB (seeded) and the API running, then:

```bash
cd web
npx playwright install chromium   # first time only
npm run e2e                       # builds, starts the web app on :3100, runs e2e/events.spec.ts
```

Tests: logged-out `/events/new` redirects to login, log in as Alice, create an event, find it in the list (quick view), RSVP, delete it; and Bob gets a 403 page on Alice's edit page.

## Git tags

`git checkout day1` (or `day2`, `day3`). Each tag builds with `npm run build`. Paths are relative to `web/`.

### day1: App Router and rendering

- `app/layout.tsx` root layout + nav, `next/font`; `app/events/layout.tsx` nested layout; `app/page.tsx` static home
- `app/events/page.tsx` list: `searchParams` is a Promise, awaited inside `<Suspense>`
- `components/event-search.tsx` `next/form` GET search form (Server Component, client-side navigation)
- `app/events/[id]/page.tsx` detail: `params` Promise, `notFound()`, `PageProps<'/events/[id]'>`
- `app/events/category/[category]/page.tsx` second dynamic segment
- `app/events/loading.tsx`, `app/events/[id]/loading.tsx`, `app/events/error.tsx` (`retry`), `app/events/[id]/not-found.tsx`, `app/not-found.tsx`, `app/global-error.tsx`
- `components/nav-link.tsx` the Client Component: `usePathname` + `useLinkStatus`; `components/event-card.tsx` `next/link`
- `lib/api.ts` server-only fetch helper; `lib/data/events.ts` `getEvents` / `getEvent`
- `next.config.ts` Cache Components + Partial Prefetching (scaffold defaults)
- API: `api/src/app.js` (routes), `models.js`, `seed.js`

### day2: mutations, auth, caching

- `lib/actions/auth.ts` login / register / logout Server Actions + zod, `revalidatePath`, `redirect`
- `app/(auth)/login/page.tsx`, `app/(auth)/register/page.tsx` `useActionState` forms; `components/submit-button.tsx` `useFormStatus`
- `lib/session.ts` JWT in an httpOnly cookie (`cookies()`), verified with `jose`; `requireUser()` calls `unauthorized()`
- `proxy.ts` redirects logged-out users from `/events/new`, `/events/[id]/edit`, `/me`
- `lib/actions/events.ts` create / edit / delete / RSVP, auth re-checked in each, `updateTag('events')`
- `lib/data/events.ts` now `'use cache'` + `cacheTag('events')` + `cacheLife('hours')`
- `app/events/new/page.tsx`, `app/events/[id]/edit/page.tsx` (`forbidden()` for non-owners); RSVP/edit/delete buttons in `app/events/[id]/page.tsx`
- `app/unauthorized.tsx`, `app/forbidden.tsx` (`experimental.authInterrupts` in `next.config.ts`)
- `components/nav-user.tsx` cookie read behind `<Suspense>` in the layout; `components/event-form.tsx`, `components/field.tsx`
- `app/api/health/route.ts`, `app/api/revalidate/route.ts` Route Handlers (`revalidateTag('events', 'max')`)

### day3: production-ready

- `app/stats/page.tsx` + `lib/data/stats.ts` `/stats`, two `<Suspense>` sections, `'use cache'` + `cacheLife('minutes')`
- `components/event-card.tsx`, `app/events/[id]/page.tsx` `next/image`; `next.config.ts` `images.remotePatterns`
- `app/events/[id]/page.tsx` `generateMetadata` + Open Graph, `after()` + `lib/analytics.ts`
- `app/events/[id]/opengraph-image.tsx` (+ `twitter-image.tsx`) `ImageResponse`
- `app/events/category/[category]/page.tsx` `generateStaticParams`
- `app/@modal/default.tsx`, `app/default.tsx`, `app/@modal/(.)events/[id]/page.tsx`, `components/modal.tsx`, `{modal}` in `app/layout.tsx` parallel + intercepting routes (click an event in the list: quick view; reload: full page)
- `instrumentation.ts` (`register`, `onRequestError`), `instrumentation-client.ts`
- `app/sitemap.ts`, `app/robots.ts`
- `e2e/events.spec.ts`, `playwright.config.ts` Playwright
- `next.config.ts` `output: 'standalone'`; `Dockerfile` (web), `../api/Dockerfile`, `docker-compose.yml`

## Notes

- `web/AGENTS.md` is generated by `create-next-app` and points coding agents at the docs bundled in `node_modules/next/dist/docs`.
- Next.js has a security release announced for 2026-12-15: run `npm install next@latest` in `web/` after that date.
