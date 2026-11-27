# Cleanse Cleaning Company — SEO-first website prototype

A responsive React + TypeScript + Vite demonstration for Cleanse Cleaning Company. It includes 18 public routes plus a development-only SEO planning dashboard.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production-style static build

```bash
npm run build
npm run preview
```

The build creates a client bundle, a server-rendered React bundle, then prerenders the priority routes into individual HTML files under `dist/`. Each generated route receives its own title, meta description, canonical URL, robots directive, Open Graph tags and JSON-LD schema.

The prerender script uses React's `renderToString` and React Router's `StaticRouter`. Client hydration uses `BrowserRouter`. The generated static HTML is therefore meaningful before JavaScript executes; do not deploy as a client-only SPA fallback if SEO prerendering is required.

## Routes

- `/` — Home
- `/about`
- `/services`
- `/services/recurring-cleaning`
- `/services/deep-cleaning`
- `/services/move-in-move-out-cleaning`
- `/services/commercial-cleaning`
- `/reviews`
- `/faq`
- `/get-a-quote`
- `/contact`
- `/areas`
- `/areas/westlake-oh`
- `/areas/avon-oh`
- `/areas/cleveland-oh`
- `/areas/aurora-oh`
- `/areas/akron-oh`
- `/areas/barberton-oh`
- `/dev/seo-audit` — Development-only dashboard; excluded from sitemap and marked noindex/nofollow.

## Important pre-launch tasks

1. Replace `https://www.example.com` in `src/data/site.ts`, `src/lib/seo.ts`, `public/sitemap.xml`, `public/robots.txt` and the prerender script with the verified production domain.
2. Replace phone, email and street-address placeholders with verified business information.
3. Verify the supplied 5.0-star / 45-review / Google Guaranteed / BBB Accredited claims against current primary sources before publication.
4. Confirm exact service coverage and ZIP codes in all six target areas. City pages currently disclose that address-level coverage needs confirmation.
5. Confirm service checklists, exclusions, supplies, scheduling, pricing, policies and commercial facility capabilities with the business.
6. Replace demo photography with licensed client-approved images and retain descriptive alt text.
7. Add genuine review excerpts only after approval and source verification.
8. Review privacy, accessibility and legal pages with the client.
9. Connect quote/contact forms to GoHighLevel or another approved endpoint. The current form validates in-browser and deliberately does not transmit or persist data.
10. Validate structured data and page metadata using production-domain tools after deployment.

## SEO notes

- Keyword themes in `/dev/seo-audit` are hypotheses based on the supplied brief; no search volumes, difficulty scores or ranking claims are fabricated.
- `LocalBusiness`, `Organization`, `Service` and `BreadcrumbList` JSON-LD are generated from the route. Unknown business data remains explicitly marked as a placeholder and must be replaced before launch.
- No aggregate rating or review schema is included, because the supplied rating/review figures are unverified and no individual review content was provided.
- FAQ content is visible on relevant pages; FAQPage schema is intentionally omitted rather than asserting rich-result eligibility.
- The sitemap includes only public routes; the internal SEO dashboard is blocked in robots and marked noindex.
- The production migration can preserve route slugs, page content, metadata map, schema logic and the internal linking plan in WordPress.

## Form integration

The form handler is intentionally local-only. In `src/pages/Pages.tsx`, replace the success-only `submit` function with a secure request to the approved GoHighLevel endpoint or a server-side proxy. Do not expose private API keys in browser code. Add server-side validation, spam protection, consent language and a privacy notice before production use.
