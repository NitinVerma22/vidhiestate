# Vidhi Real Estate (Next.js App Router — Frontend Only)

Frontend-only Next.js App Router rebuild of the **Vidhi Real Estate — Vidhi World** website, preserving the identical visual design, editorial typography, layout, responsive breakpoints, motion choreography, plot data, and pages.

## Stack
- **Next.js** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss`) + custom editorial tokens
- **Lucide React** icons & **Radix UI Select**
- **Zod** validation & **Vitest** unit tests

## Routes
- `/` — Home (Hero, search bar, project facts, featured plots, approach/trust, 16 community amenities, site plan preview, plot categories, about preview, CTA, testimonials)
- `/properties` — Plots discovery with URL-synced search, Plot Type, Block, price range, sorting, and reset
- `/properties/[slug]` — Plot detail view with gallery, plot specs, overview, details, community amenities, location, enquiry form, and similar plots
- `/site-plan` — Full Vidhi World layout plan, area statement, PDF link, Block A / Block B / Commercial plot schedules, and location map link
- `/about` — Company story, vision, mission, core values, trust points, and 4-step approach
- `/services` — All 6 services linking directly to `/contact?interest=...`
- `/contact` — Contact details/placeholders, pre-fillable enquiry form, and site map link

## Asset Paths (`/__l5e/assets-v1/...`)
All `/__l5e/assets-v1/...` media and PDF pointers in `src/assets/` and `src/data/properties.ts` are preserved as-is.
To resolve them via Next.js rewrites in deployment or local preview, set `NEXT_PUBLIC_ASSETS_BASE_URL` in `.env.local` (e.g. your published Lovable origin) and `next.config.ts` will proxy `/__l5e/assets-v1/:path*`.

## Optional Enquiry Endpoint
Enquiries are validated client-side with Zod (including honeypot protection). Set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` in `.env.local` if you want form submissions forwarded to a form service or webhook.

## Development
```bash
npm install
npm run dev
```

## Checks
```bash
npm run typecheck
npm run lint
npm test
npm run build
```
