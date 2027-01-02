# Dr. Jiten Chowdhry website

Next.js App Router project for drjitenchowdhry.com.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run typecheck
```

Node 20.9 or newer. Deploy on Vercel (region bom1).

## Indexing control

The production build on Vercel is indexable. Previews and local builds are not, and every `*.vercel.app` address sends `X-Robots-Tag: noindex`, so only the main domain is indexed.

- `npm run build` ends with `scripts/check-indexing.mjs`, which fails a production build that blocks crawlers or marks a page noindex.
- `NEXT_PUBLIC_NOINDEX=1` forces noindex even in production.
- `NEXT_PUBLIC_ALLOW_INDEXING=true` makes a local build indexable, for checks.
- Google Search Console verification: set `NEXT_PUBLIC_GSC_VERIFICATION`.

## Validation

```bash
npm run validate:seo     # metadata, routes, crawler-output checks against a running server
npm run validate:schema  # JSON-LD structure and FAQ exact-match checks
```

Both run against `http://127.0.0.1:3000` by default; override with `VALIDATE_BASE`.

## IndexNow

`/api/indexnow` submits sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver). Authenticate with a bearer token: `CRON_SECRET` (used automatically by the Vercel cron in `vercel.json`) or `INDEXNOW_SECRET` for manual pushes. While indexing is disabled the route reports `skipped` and submits nothing. The public key file must be served at the domain root (already in `public/`).

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict.
- Routes are static; `/api/indexnow` is the only dynamic function.
- Fonts are self-hosted with Fontsource (Instrument Serif, Manrope, IBM Plex Mono). Nothing is loaded from Google, which helps with DPDP compliance.
- Tailwind CSS v4 tokens in `app/globals.css`; preflight off so the site's own CSS stays as designed.

## Where things are

| Path | What |
|---|---|
| `lib/site-config.ts` | Single source for doctor, phone, WhatsApp, email, clinics and domain |
| `content/seo/` | Structured content registry: treatments, FAQs, citations |
| `lib/seo/` | Metadata, schema (JSON-LD), llms.txt generation, indexing logic |
| `app/**/page.tsx` | One route per page (booking is `/book`) |
| `components/pages/*Page.tsx` | Page content (JSX) |
| `components/site/` | Header with mega menu, mobile drawer, footer, cookie panel, icon sprite |
| `lib/page-scripts/*.js` | Each page's interactive behaviour, loaded once by `components/PageScript.tsx` |
| `styles/` | `treatment-base.css` (shared) and one CSS file per page |
| `public/img/` | Photos in use |
| `lib/old-redirects.ts` | 241 legacy URLs from the previous sites mapped to new pages; wired in `next.config.ts` |

## Content rules

- No dashes in copy.
- No "best", "cure", "100%", no testimonials, no fees.
- The medical registration number appears wherever the doctor is credited.
- Booking is WhatsApp only.
- The cookie panel does not load analytics until the visitor consents.
