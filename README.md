# ScaleAble — marketing site

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript. Built for Vercel.

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | no | Canonical origin for metadata, sitemap, OG tags and the Reddit CAPI event source URL. Defaults to `https://www.scaleableapp.com`. Set it only when deploying to a different domain. |
| `NEXT_PUBLIC_BOOK_CALL_URL` | no | Scheduling link override. **Set this once** and every "Book a Call" CTA on the site updates. Defaults to `https://calendar.app.google/DipKGPYwU4EP6HK97`. |
| `RESEND_API_KEY` | yes, for the lead form | Server-side only. Without it `/api/lead` returns `503 email_not_configured` and the form falls back to a pre-filled `mailto:` link. |
| `LEAD_FROM_EMAIL` | no | Verified Resend sender. Defaults to the Resend onboarding sender. |
| `LEAD_TO_EMAIL` | no | Lead destination. Defaults to `hello@scaleableapp.com`. |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | no | Tag scripts load only when an ID is present. No JS ships while they are empty. |
| `NEXT_PUBLIC_REDDIT_PIXEL_ID` | no | Overrides the Reddit pixel ID. The live ID is the built-in default, so the pixel loads without setting this. |

## Where to change things

| What | File |
| --- | --- |
| Agency fee rate, cap, formula and fee maths | `src/lib/pricing.ts` |
| Email, Shopify app URL, booking URL, navigation, footer links | `src/lib/site.ts` |
| Managed service capabilities, pillars, onboarding steps | `src/content/services.ts` |
| Software modules and screenshot slots | `src/content/software.ts` |
| Case studies | `src/content/caseStudies.ts` |
| FAQs | `src/content/faqs.ts` |
| Insights articles | `src/content/insights.ts` |
| Brand colours, type scale, motion | `src/app/globals.css` (`@theme` block) |
| Lead email template and delivery | `src/app/api/lead/route.ts` |

## Managed-service pricing

The managed agency service is performance-based. Every page reads the numbers from
`src/lib/pricing.ts`, so the rate and the cap cannot drift between pages:

- `AGENCY_FEE_RATE` — 20% of monthly eligible profit.
- `AGENCY_FEE_CAP` — $3,000 maximum total agency fee per month.
- `calculateAgencyFee()` / `calculateFeeBreakdown()` — the fee maths behind the pricing-page
  calculator, the worked examples and the tests in `src/lib/pricing.test.ts`.

Eligible profit is calculated after advertising spend and agreed direct costs and before the
agency fee; a month without positive eligible profit carries no fee. Clients fund advertising and
business costs directly. The standalone ScaleAble Shopify app subscription is a separate offer and
is not affected by any of this.

## Case studies

`src/content/caseStudies.ts` holds the published client case studies. To add one, append a
study with a unique slug: the story goes in `body` and `conclusion` (the same block format as
insights, with inline `**bold**`), the figures in `results.rows` (the `primary` row is
emphasised in the table and shown first on cards), and the store's ScaleAble dashboard
screenshot goes in `public/brand/`, referenced from `image` with its pixel size. Each study
gets a card on `/results`, its own detail page at `/results/[slug]` and a sitemap entry; the
first two also appear on the home page.

## Replacing the placeholder content

**Imagery.** Every image slot renders an `<ImagePlaceholder />` that states what belongs
there, the recommended pixel size and the aspect ratio. Search for `ImagePlaceholder` to
find them all and swap each for a `next/image`.

**Logo.** `public/brand/scaleable-logo.svg` is the supplied master asset. The dark-surface
variant and the icon-only marks are derived from it — if the master is ever updated, re-run:

```bash
node tools/generate-logo-variants.mjs
```

## Analytics

CTAs carry `data-analytics-id` (stable event name) and `data-analytics-location`, so GTM or a
single delegated listener can capture conversions without editing components. Event names
live in `src/lib/analytics.ts`: `book_call_click`, `lead_form_submit`, `lead_generated`,
`pricing_cta_click`, `shopify_install_click`, `contact_cta_click`, `case_study_open`.

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm test           # node --test (pricing/fee calculation unit tests)
```
