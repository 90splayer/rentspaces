# RentSpaces marketplace (rentspaces.app)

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
| `SPACITY_URL` | default `https://spacity.rentspaces.app` (owner sign-up and legal links) |

## Run
`npm install`, then `npm run dev`. Checks: `npm run typecheck`, `npm run lint`, `npm test` (see docs/TESTING.md), `npm run build`.

## Pages
`/` landing + newest spaces, `/spaces` search (filters, sort, paging, all in the address bar), `/spaces/[id]` detail with live
availability, `/api/spaces/[id]/slots`, `sitemap.xml`, `robots.txt`.

## Not built yet (Phase 3+)
Renter accounts and the request-to-book form (the detail page currently offers a WhatsApp hand-off), notifications, payments.
