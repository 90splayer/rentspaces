# Rent Spaces marketplace (rentspaces.app)

Next.js 16 / React 19 / Tailwind 4. Separate app, shared PostgreSQL database with Spacity.

## How it reaches data
It connects as `rentspaces_app`, a login with **no table access**: it can only run the `mp_*` functions created by Spacity's
migration `0019_marketplace_read.sql`. Those return only spaces that ops approved of businesses that are active, never venue contact
details, and never who holds a booked slot. The availability engine (`src/lib/availability`, `src/lib/time`, `src/lib/pricing.ts`)
is a copy of Spacity's pure modules, so renters see exactly the free times the venue's staff see.

## Environment
| Variable | Notes |
|---|---|
| `DATABASE_URL` | the `rentspaces_app` connection string (not the owner or app login) |
| `CLOUDINARY_CLOUD_NAME` | same cloud as Spacity, so listing photos show |
| `APP_URL` | default `https://rentspaces.app` |
| `SPACITY_URL` | default `https://spacity.rentspaces.app` (owner sign-up, legal links, and where venues review requests) |
| `POSTMARK_API_KEY`, `EMAIL_FROM` | same values as Spacity: sends confirmation, reset and request emails. Production refuses to send without them |
| `BCRYPT_ROUNDS`, `SESSION_TTL_DAYS`, `SESSION_IDLE_DAYS` | optional (12, 30, 14) |

## Run
`npm install`, then `npm run dev`. Checks: `npm run typecheck`, `npm run lint`, `npm test` (see docs/TESTING.md), `npm run build`.

## Pages
`/` landing + newest spaces, `/spaces` search, `/spaces/[id]` detail with live availability and the request form,
`/signup`, `/signin`, `/verify`, `/forgot`, `/reset`, `/account` (my requests, cancel, details), `/api/spaces/[id]/slots`, `sitemap.xml`, `robots.txt`.

## Accounts and requests
Renters use the shared `users` table (one account for Spacity and Rent Spaces). Email must be confirmed before sign-in; the emailed link only opens a page, and a button click confirms it. A request lands in the venue's Requests inbox in Spacity, marked "via Rent Spaces". Nothing is reserved until the venue turns it into a booking; renters pay the venue directly.

## Not built yet
Online payments (Paystack/Flutterwave), reviews, saved spaces, SEO landing pages per area.

## Search engines

Spaces are served from `/spaces/<name>-<id>` (old addresses redirect), with `/spaces/in/<city>` and `/spaces/type/<type>` landing pages, JSON-LD and a sitemap built from live spaces. Filtered search views are `noindex`. Needs Spacity migration 0022.
